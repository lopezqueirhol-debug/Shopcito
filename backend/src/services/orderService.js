const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const { decrementStock, restoreStock } = require('./stockService');

const validateRequestedItems = (requestedItems) => {
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    throw new AppError('Debes enviar al menos un producto', 400);
  }

  for (const item of requestedItems) {
    if (!item || !mongoose.isValidObjectId(item.productId)) {
      throw new AppError('Producto no valido', 400);
    }

    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new AppError('La cantidad de cada producto debe ser un entero mayor que cero', 400);
    }
  }
};

const mergeDuplicates = (requestedItems) => {
  const merged = new Map();

  for (const item of requestedItems) {
    const key = String(item.productId).toLowerCase();
    merged.set(key, (merged.get(key) || 0) + item.quantity);
  }

  return merged;
};

const buildOrderItems = async (requestedItems) => {
  validateRequestedItems(requestedItems);
  const merged = mergeDuplicates(requestedItems);
  const ids = [...merged.keys()];
  const products = await Product.find({ _id: { $in: ids } });
  const productsById = new Map(products.map((product) => [String(product._id), product]));

  const items = ids.map((id) => {
    const product = productsById.get(id);
    if (!product) {
      throw new AppError(`Producto no encontrado: ${id}`, 400);
    }

    return {
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: merged.get(id),
    };
  });

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { items, total: Math.round(total * 100) / 100 };
};

const createOrder = async (userId, requestedItems) => {
  const { items, total } = await buildOrderItems(requestedItems);
  const decremented = [];

  try {
    for (const item of items) {
      const updated = await decrementStock(item.product, item.quantity);
      if (!updated) {
        throw new AppError(`Stock insuficiente para ${item.name}`, 400);
      }
      decremented.push(item);
    }

    return await Order.create({ user: userId, items, total });
  } catch (error) {
    await Promise.all(decremented.map((item) => restoreStock(item.product, item.quantity)));
    throw error;
  }
};

const listUserOrders = (userId) => Order.find({ user: userId }).sort({ date: -1 });

const listAllOrders = () => Order.find().sort({ date: -1 }).populate('user', 'name email');

const findOrderById = async (orderId) => {
  if (!mongoose.isValidObjectId(orderId)) {
    throw new AppError('Pedido no encontrado', 404);
  }

  const order = await Order.findById(orderId).populate('user', 'name email');
  if (!order) {
    throw new AppError('Pedido no encontrado', 404);
  }

  return order;
};

// Un pedido se cancela solo antes de entregarse, entregado y cancelado son finales
const ALLOWED_TRANSITIONS = {
  pendiente: ['enviado', 'cancelado'],
  enviado: ['entregado', 'cancelado'],
};

const updateOrderStatus = async (orderId, newStatus) => {
  const order = await findOrderById(orderId);

  if (typeof newStatus !== 'string' || !newStatus.trim()) {
    throw new AppError('Estado de pedido no valido', 400);
  }

  if (!(ALLOWED_TRANSITIONS[order.status] || []).includes(newStatus)) {
    throw new AppError(`No se puede cambiar el pedido de ${order.status} a ${newStatus}`, 400);
  }

  order.status = newStatus;
  const saved = await order.save();

  // Las unidades de un pedido cancelado vuelven al inventario
  if (newStatus === 'cancelado') {
    await Promise.all(saved.items.map((item) => restoreStock(item.product, item.quantity)));
  }

  return saved;
};

module.exports = {
  buildOrderItems,
  createOrder,
  listUserOrders,
  listAllOrders,
  findOrderById,
  updateOrderStatus,
};

const mongoose = require('mongoose');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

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
    const key = String(item.productId);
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

const createOrder = async () => null;

module.exports = { buildOrderItems, createOrder };

const mongoose = require('mongoose');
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
  mergeDuplicates(requestedItems);
  return { items: [], total: 0 };
};

const createOrder = async () => null;

module.exports = { buildOrderItems, createOrder };

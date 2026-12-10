const Product = require('../models/Product');

// Devuelve el producto actualizado, o null si no hay stock suficiente
const decrementStock = (productId, quantity) =>
  Product.findOneAndUpdate(
    { _id: productId, stock: { $gte: quantity } },
    { $inc: { stock: -quantity } },
    { returnDocument: 'after' }
  );

const restoreStock = async () => {};

module.exports = { decrementStock, restoreStock };

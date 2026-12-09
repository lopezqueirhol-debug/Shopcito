const mongoose = require('mongoose');
const Product = require('../models/Product');
const { PRODUCT_CATEGORIES } = require('../config/productCategories');
const { formatProduct, formatProducts } = require('../views/productView');
const { deleteImage } = require('../middlewares/uploadMiddleware');

// Escapa los caracteres especiales para que la busqueda no se interprete como regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getProducts = async (req, res) => {
  // req.query es de solo lectura en Express 5, solo se leen sus valores
  const { buscar, categoria } = req.query;
  const filter = {};

  if (typeof buscar === 'string' && buscar.trim()) {
    filter.name = new RegExp(escapeRegex(buscar.trim()), 'i');
  }

  if (typeof categoria === 'string' && categoria.trim()) {
    const category = categoria.trim().toLowerCase();

    if (!PRODUCT_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: 'Categoria no valida' });
    }

    filter.category = category;
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(formatProducts(products, req));
};

const getProductById = async (req, res) => {
  const { id } = req.params;

  // Un id mal formado se trata igual que uno que no existe
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  res.json(formatProduct(product, req));
};

// Toma solo los campos permitidos para que nadie fije image o _id a mano
const pickProductFields = (body = {}) => {
  const fields = {};

  ['name', 'description', 'price', 'category', 'stock'].forEach((key) => {
    if (body[key] !== undefined) fields[key] = body[key];
  });

  return fields;
};

const createProduct = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'La imagen es obligatoria' });
  }

  try {
    const product = await Product.create({
      ...pickProductFields(req.body),
      image: req.file.filename,
    });

    res.status(201).json(formatProduct(product, req));
  } catch (err) {
    // Evita dejar un archivo huerfano si el producto no se pudo crear
    await deleteImage(req.file.filename);
    throw err;
  }
};

module.exports = { getProducts, getProductById, createProduct };

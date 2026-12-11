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

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const newImage = req.file ? req.file.filename : null;

  // Un id mal formado se trata igual que uno que no existe
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;

  if (!product) {
    // La foto ya se guardo antes de llegar aqui
    await deleteImage(newImage);
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  const oldImage = product.image;
  product.set(pickProductFields(req.body));
  if (newImage) product.image = newImage;

  try {
    // save corre todos los validadores, a diferencia de findByIdAndUpdate
    await product.save();
  } catch (err) {
    await deleteImage(newImage);
    throw err;
  }

  // La foto anterior se borra solo cuando el cambio ya quedo guardado
  if (newImage) await deleteImage(oldImage);

  res.json(formatProduct(product, req));
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;

  // Un id mal formado se trata igual que uno que no existe
  const product = mongoose.isValidObjectId(id) ? await Product.findByIdAndDelete(id) : null;

  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  // La imagen se borra despues de eliminar el producto para no dejarlo sin foto si algo falla
  await deleteImage(product.image);

  res.json({ message: 'Producto eliminado' });
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };

const mongoose = require('mongoose');
const { PRODUCT_CATEGORIES } = require('../config/productCategories');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'La descripcion es obligatoria'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo'],
    },
    category: {
      type: String,
      required: [true, 'La categoria es obligatoria'],
      lowercase: true,
      trim: true,
      enum: { values: PRODUCT_CATEGORIES, message: 'Categoria no valida' },
    },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio'],
      min: [0, 'El stock no puede ser negativo'],
      default: 0,
      // El stock se cuenta en unidades enteras
      validate: {
        validator: Number.isInteger,
        message: 'El stock debe ser un numero entero',
      },
    },
    // Solo el nombre del archivo, la ruta completa se arma en la vista
    image: {
      type: String,
      required: [true, 'La imagen es obligatoria'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);

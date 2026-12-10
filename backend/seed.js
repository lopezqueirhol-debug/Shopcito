require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const Product = require('./src/models/Product');

const sampleProducts = [
  {
    name: 'Camiseta Basica Negra',
    description: 'Camiseta de algodon 100% comoda para uso diario.',
    price: 750,
    stock: 25,
    category: 'ropa',
    image: '',
  },
  {
    name: 'Auriculares Inalambricos',
    description: 'Sonido nitido con cancelacion de ruido y estuche de carga.',
    price: 2400,
    stock: 12,
    category: 'electronica',
    image: '',
  },
  {
    name: 'Taza de Ceramica',
    description: 'Taza resistente de 350 ml ideal para cafe o te.',
    price: 450,
    stock: 40,
    category: 'hogar',
    image: '',
  },
];

const runSeed = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log('Datos de prueba cargados correctamente');
  } catch (error) {
    console.error('Error al cargar datos de prueba:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

runSeed();

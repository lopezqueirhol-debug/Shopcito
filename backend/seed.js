require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const Order = require('./src/models/Order');
const Product = require('./src/models/Product');
const User = require('./src/models/User');
const { createOrder } = require('./src/services/orderService');

const sampleUsers = [
  {
    name: 'Administrador',
    email: 'admin@shopcito.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Cliente Demo',
    email: 'cliente@shopcito.com',
    password: 'cliente123',
    role: 'cliente',
  },
];

const sampleProducts = [
  {
    name: 'Camiseta Basica Negra',
    description: 'Camiseta de algodon 100% comoda para uso diario.',
    price: 750,
    stock: 25,
    category: 'ropa',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
  },
  {
    name: 'Auriculares Inalambricos',
    description: 'Sonido nitido con cancelacion de ruido y estuche de carga.',
    price: 2400,
    stock: 12,
    category: 'electronica',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    name: 'Taza de Ceramica',
    description: 'Taza resistente de 350 ml ideal para cafe o te.',
    price: 450,
    stock: 40,
    category: 'hogar',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600',
  },
];

const runSeed = async () => {
  try {
    await connectDB();
    await Promise.all([Order.deleteMany({}), User.deleteMany({}), Product.deleteMany({})]);

    const createdUsers = [];
    for (const userData of sampleUsers) {
      createdUsers.push(await User.create(userData));
    }

    const createdProducts = await Product.insertMany(sampleProducts);
    const demoClient = createdUsers.find((user) => user.role === 'cliente');

    if (demoClient && createdProducts.length >= 2) {
      await createOrder(demoClient._id, [
        { productId: createdProducts[0]._id, quantity: 2 },
        { productId: createdProducts[1]._id, quantity: 1 },
      ]);
    }

    console.log('Datos de prueba cargados correctamente');
  } catch (error) {
    console.error('Error al cargar datos de prueba:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

runSeed();

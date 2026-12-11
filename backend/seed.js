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

// Mismos productos del mockup, con fotos externas para no versionar imagenes
const sampleProducts = [
  {
    name: 'Audifonos inalambricos',
    description:
      'Audifonos de diadema con conexion Bluetooth y microfono integrado, ideales para musica y llamadas.',
    price: 3490,
    stock: 24,
    category: 'electronica',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    name: 'Camiseta basica de algodon',
    description: 'Camiseta de algodon 100% comoda para uso diario.',
    price: 790,
    stock: 60,
    category: 'ropa',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
  },
  {
    name: 'Lampara de escritorio',
    description: 'Lampara metalica con brazo ajustable para leer o trabajar.',
    price: 1250,
    stock: 15,
    category: 'hogar',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
  },
  {
    name: 'Balon de futbol',
    description: 'Balon numero 5 cosido a maquina para cancha de grama.',
    price: 980,
    stock: 32,
    category: 'deportes',
    image: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600',
  },
  {
    name: 'Termo de acero 750 ml',
    description: 'Mantiene las bebidas frias por 24 horas y calientes por 12.',
    price: 650,
    stock: 48,
    category: 'hogar',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
  },
  {
    name: 'Teclado inalambrico',
    description: 'Teclado compacto y silencioso con bateria recargable.',
    price: 2890,
    stock: 9,
    category: 'electronica',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
  },
  {
    name: 'Gorra deportiva',
    description: 'Gorra con malla transpirable y cierre ajustable.',
    price: 450,
    stock: 0,
    category: 'ropa',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600',
  },
  {
    name: 'Mochila deportiva',
    description: 'Mochila resistente al agua con compartimiento para laptop.',
    price: 1590,
    stock: 18,
    category: 'deportes',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  },
  {
    name: 'Taza de ceramica',
    description: 'Taza resistente de 350 ml ideal para cafe o te.',
    price: 450,
    stock: 40,
    category: 'hogar',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600',
  },
  {
    name: 'Reloj minimalista',
    description: 'Reloj analogico con correa de silicona y resistencia al agua.',
    price: 2150,
    stock: 12,
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    name: 'Lentes de sol',
    description: 'Lentes con proteccion UV400 y marco ligero.',
    price: 1190,
    stock: 20,
    category: 'accesorios',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600',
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

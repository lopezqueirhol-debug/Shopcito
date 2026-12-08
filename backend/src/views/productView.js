// Arma la URL completa de la imagen para que el frontend no dependa del host del backend
const formatProduct = (product, req) => ({
  id: product._id.toString(),
  name: product.name,
  description: product.description,
  price: product.price,
  category: product.category,
  stock: product.stock,
  imageUrl: `${req.protocol}://${req.get('host')}/uploads/${product.image}`,
  createdAt: product.createdAt,
  updatedAt: product.updatedAt,
});

const formatProducts = (products, req) => products.map((product) => formatProduct(product, req));

module.exports = { formatProduct, formatProducts };

import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AdminLayout from './components/admin/AdminLayout';
import AdminRoute from './components/admin/AdminRoute';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';
import NotFound from './pages/NotFound';
import AdminSummary from './pages/admin/AdminSummary';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminOrders from './pages/admin/AdminOrders';

// El panel tiene su propio menu lateral y las pantallas de acceso van a pantalla completa
const FULL_SCREEN_PATHS = ['/login', '/register'];

const EditProductRoute = () => {
  const { id } = useParams();
  return <AdminProductForm key={id} />;
};

const App = () => {
  const { pathname } = useLocation();
  const hasShopLayout = !pathname.startsWith('/admin') && !FULL_SCREEN_PATHS.includes(pathname);

  return (
    <div className="app-shell">
      {hasShopLayout && <Navbar />}
      <div className="app-shell__content">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminSummary />} />
            <Route path="productos" element={<AdminProducts />} />
            <Route path="productos/nuevo" element={<AdminProductForm />} />
            {/* La key reinicia el formulario si se pasa de un producto a otro */}
            <Route path="productos/:id/editar" element={<EditProductRoute />} />
            <Route path="pedidos" element={<AdminOrders />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {hasShopLayout && <Footer />}
    </div>
  );
};

export default App;

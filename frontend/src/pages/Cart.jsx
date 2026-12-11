import { useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import OrderConfirmation from '../components/OrderConfirmation';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { createOrder, isSessionError } from '../services/orderService';
import '../styles/orderTheme.css';
import '../styles/cart.css';

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, total, itemCount } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [needsLogin, setNeedsLogin] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleConfirm = async () => {
    if (submitting || items.length === 0) return;

    if (!isAuthenticated) {
      setError('Inicia sesion para realizar tu pedido');
      setNeedsLogin(true);
      return;
    }

    // Solo los clientes pueden crear pedidos en el backend
    if (isAdmin) {
      setError('El administrador no puede realizar pedidos');
      return;
    }

    setError('');
    setNeedsLogin(false);
    setSubmitting(true);
    try {
      const data = await createOrder(items);
      setConfirmedOrder(data.order);
      clearCart();
    } catch (err) {
      setError(err.message || 'No se pudo realizar el pedido');
      setNeedsLogin(isSessionError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return <OrderConfirmation order={confirmedOrder} />;
  }

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-page__container">
          <div className="cart-empty">
            <h1 className="cart-empty__title">Tu carrito esta vacio</h1>
            <p className="cart-empty__text">
              Explora el catalogo y agrega productos para realizar tu pedido.
            </p>
            <Link to="/" className="cart-empty__cta">
              Ir al catalogo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const productLabel = items.length === 1 ? 'producto' : 'productos';
  const unitLabel = itemCount === 1 ? 'unidad' : 'unidades';

  return (
    <section className="cart-page">
      <div className="cart-page__container">
        <header className="cart-page__header">
          <h1 className="cart-page__title">Tu carrito</h1>
          <p className="cart-page__subtitle">
            {items.length} {productLabel}, {itemCount} {unitLabel}
          </p>
        </header>

        {error && (
          <div className="cart-alert" role="alert">
            <span>{error}</span>
            {needsLogin && (
              <Link to="/login" state={{ from: '/cart' }} className="cart-alert__link">
                Iniciar sesion
              </Link>
            )}
          </div>
        )}

        <div className="cart-page__layout">
          <div className="cart-page__list">
            {items.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
                disabled={submitting}
              />
            ))}
          </div>

          <CartSummary
            itemCount={itemCount}
            total={total}
            onConfirm={handleConfirm}
            submitting={submitting}
          />
        </div>
      </div>
    </section>
  );
};

export default Cart;

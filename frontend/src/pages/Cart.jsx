import { useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import { useCart } from '../context/useCart';
import { createOrder } from '../services/orderService';

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, total, itemCount } = useCart();
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (submitting || items.length === 0) return;

    setSubmitting(true);
    try {
      await createOrder(items);
      clearCart();
    } finally {
      setSubmitting(false);
    }
  };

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

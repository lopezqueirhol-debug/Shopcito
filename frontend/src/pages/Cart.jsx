import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

const Cart = () => {
  const { items } = useCart();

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

  return (
    <section className="cart-page">
      <div className="cart-page__container">
        <header className="cart-page__header">
          <h1 className="cart-page__title">Tu carrito</h1>
        </header>
      </div>
    </section>
  );
};

export default Cart;

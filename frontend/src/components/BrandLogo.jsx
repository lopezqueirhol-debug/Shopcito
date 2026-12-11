import { Link } from 'react-router-dom';
import Icon from './Icon';

// Logo del mockup, la variante light se usa sobre fondos oscuros
const BrandLogo = ({ to = '/', variant = 'dark' }) => (
  <Link to={to} className={`brand-logo brand-logo--${variant}`}>
    <span className="brand-logo__mark">
      <Icon name="bag" />
    </span>
    <span className="brand-logo__text">Shopcito</span>
  </Link>
);

export default BrandLogo;

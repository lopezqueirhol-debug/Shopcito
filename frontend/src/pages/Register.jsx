import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/useAuth';
import '../styles/auth.css';

// Igual que el minimo del modelo User en el backend
const MIN_PASSWORD_LENGTH = 6;

const validateForm = ({ name, email, password, confirmPassword }) => {
  if (!name.trim() || !email.trim() || !password) return 'Completa todos los campos';
  if (!/\S+@\S+\.\S+/.test(email)) return 'El correo no es valido';
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`;
  }
  if (password !== confirmPassword) return 'Las contraseñas no coinciden';
  return '';
};

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const from = location.state?.from || '/';

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : from} replace />;
  }

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'No se pudo crear la cuenta');
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      heroTitle="Crea tu cuenta en un minuto."
      heroText="Con tu cuenta puedes guardar tu carrito, hacer pedidos y consultar tu historial."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-form__header">
          <h1 className="auth-form__title">Crear cuenta</h1>
          <p className="auth-form__subtitle">Registrate como cliente de Shopcito.</p>
        </div>
        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}
        <div className="form-field">
          <label htmlFor="name" className="form-field__label">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className="form-field__input"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="email" className="form-field__label">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="form-field__input"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="password" className="form-field__label">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            className="form-field__input"
            value={form.password}
            onChange={handleChange}
            minLength={MIN_PASSWORD_LENGTH}
            required
          />
          <span className="form-field__hint">Minimo {MIN_PASSWORD_LENGTH} caracteres</span>
        </div>
        <div className="form-field">
          <label htmlFor="confirmPassword" className="form-field__label">
            Confirmar contraseña
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="form-field__input"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          className="button button--primary button--block"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
        <p className="auth-form__switch">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" state={location.state}>
            Inicia sesion
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;

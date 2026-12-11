import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useAuth } from '../context/useAuth';
import '../styles/auth.css';

// El admin entra a su panel y el cliente vuelve a donde estaba
const getHomePath = (user, from) => (user.role === 'admin' ? '/admin' : from || '/');

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const from = location.state?.from;

  if (user) {
    return <Navigate to={getHomePath(user, from)} replace />;
  }

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError('');
    setIsSubmitting(true);
    try {
      const loggedUser = await login({ email: form.email.trim(), password: form.password });
      navigate(getHomePath(loggedUser, from), { replace: true });
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesion');
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      heroTitle="Compra facil, recibe en casa."
      heroText="Explora el catalogo, arma tu carrito y sigue el estado de tus pedidos."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-form__header">
          <h1 className="auth-form__title">Iniciar sesion</h1>
          <p className="auth-form__subtitle">Entra para ver tu carrito y tus pedidos.</p>
        </div>
        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}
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
            autoComplete="current-password"
            className="form-field__input"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          className="button button--primary button--block"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </button>
        <p className="auth-form__switch">
          ¿No tienes cuenta?{' '}
          <Link to="/register" state={location.state}>
            Registrate
          </Link>
        </p>
        <Link to="/" className="button button--secondary button--block">
          Seguir como invitado
        </Link>
      </form>
    </AuthLayout>
  );
};

export default Login;

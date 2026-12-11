import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../../components/Icon';
import { PRODUCT_CATEGORIES } from '../../config/productCategories';
import { createProduct, getProductById, updateProduct } from '../../services/productService';

// Mismos limites que valida multer en el backend
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const EMPTY_FORM = { name: '', description: '', price: '', stock: '', category: '' };

const validateForm = (form, image, isEditing) => {
  if (!form.name.trim() || !form.description.trim()) return 'Completa el nombre y la descripcion';
  if (form.price === '' || Number(form.price) < 0) return 'El precio debe ser cero o mayor';
  if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    return 'El stock debe ser un numero entero cero o mayor';
  }
  if (!form.category) return 'Elige una categoria';
  if (!isEditing && !image) return 'La imagen es obligatoria';
  return '';
};

const AdminProductForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(isEditing);
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isEditing) return undefined;
    let cancelled = false;

    getProductById(id)
      .then((product) => {
        if (cancelled) return;
        setForm({
          name: product.name,
          description: product.description,
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
        });
        setCurrentImageUrl(product.imageUrl);
        setIsLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoadError(err.message || 'No se pudo cargar el producto');
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, isEditing]);

  // Libera la URL temporal de la vista previa al cambiar de foto o salir
  useEffect(() => {
    if (!previewUrl) return undefined;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const selectImage = (file) => {
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError('Solo se permiten imagenes JPG, PNG o WEBP');
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setError('La imagen no puede superar 2 MB');
      return;
    }
    setError('');
    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    selectImage(event.dataTransfer.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm(form, image, isEditing);
    if (validationError) {
      setError(validationError);
      return;
    }

    // multipart porque la foto viaja junto con los datos en el campo image
    const formData = new FormData();
    formData.append('name', form.name.trim());
    formData.append('description', form.description.trim());
    formData.append('price', form.price);
    formData.append('stock', form.stock);
    formData.append('category', form.category);
    if (image) formData.append('image', image);

    setError('');
    setIsSubmitting(true);
    try {
      if (isEditing) await updateProduct(id, formData);
      else await createProduct(formData);
      navigate('/admin/productos');
    } catch (err) {
      setError(err.message || 'No se pudo guardar el producto');
      setIsSubmitting(false);
    }
  };

  const shownImage = previewUrl || currentImageUrl;

  const renderBody = () => {
    if (isLoading) return <p className="admin-status-text">Cargando producto...</p>;
    if (loadError) {
      return (
        <div className="admin-alert" role="alert">
          {loadError}
        </div>
      );
    }

    return (
      <form className="admin-form" onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="admin-alert admin-form__full" role="alert">
            {error}
          </div>
        )}
        <div className="admin-form__fields">
          <div className="form-field">
            <label htmlFor="name" className="form-field__label">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-field__input"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="description" className="form-field__label">
              Descripcion
            </label>
            <textarea
              id="description"
              name="description"
              className="form-field__input form-field__input--textarea"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="admin-form__row">
            <div className="form-field">
              <label htmlFor="price" className="form-field__label">
                Precio (RD$)
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="0.01"
                className="form-field__input"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="stock" className="form-field__label">
                Stock
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                className="form-field__input"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="category" className="form-field__label">
              Categoria
            </label>
            <select
              id="category"
              name="category"
              className="form-field__input"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Elige una categoria
              </option>
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <aside className="admin-form__photo">
          <h2 className="admin-form__photo-title">Foto del producto</h2>
          {shownImage ? (
            <img className="admin-form__preview" src={shownImage} alt="Vista previa" />
          ) : (
            <div
              className={`admin-dropzone${isDragging ? ' admin-dropzone--active' : ''}`}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <Icon name="upload" size={28} />
              <span>Arrastra una imagen aqui</span>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept={ALLOWED_IMAGE_TYPES.join(',')}
            className="visually-hidden"
            onChange={(event) => selectImage(event.target.files[0])}
          />
          <button
            type="button"
            className="button button--secondary button--block"
            onClick={() => fileInputRef.current?.click()}
          >
            {shownImage && <Icon name="upload" size={18} />}
            {shownImage ? 'Cambiar foto' : 'Seleccionar archivo'}
          </button>
          <span className="form-field__hint">
            {isEditing
              ? 'Si no eliges otra imagen se conserva la actual.'
              : 'Formatos JPG, PNG o WEBP de hasta 2 MB.'}
          </span>
        </aside>

        <div className="admin-form__actions">
          <button type="submit" className="button button--primary" disabled={isSubmitting}>
            {isSubmitting && 'Guardando...'}
            {!isSubmitting && (isEditing ? 'Guardar cambios' : 'Crear producto')}
          </button>
          <Link to="/admin/productos" className="button button--secondary">
            Cancelar
          </Link>
        </div>
      </form>
    );
  };

  return (
    <>
      <header className="admin-header">
        <div className="admin-header__titles">
          <h1 className="admin-header__title">
            {isEditing ? 'Editar producto' : 'Nuevo producto'}
          </h1>
          <p className="admin-header__subtitle">
            {isEditing
              ? 'Cambia los datos y guarda para actualizar el catalogo.'
              : 'Completa los datos para publicar el producto en el catalogo.'}
          </p>
        </div>
        <Link to="/admin/productos" className="admin-back-link">
          <Icon name="back" size={18} />
          Volver a productos
        </Link>
      </header>
      {renderBody()}
    </>
  );
};

export default AdminProductForm;

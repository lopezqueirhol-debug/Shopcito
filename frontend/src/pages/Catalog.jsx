import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { getProducts } from '../services/productService';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('buscar') ?? '';
  const category = searchParams.get('categoria') ?? '';
  const { addItem } = useCart();
  const { isAdmin } = useAuth();

  // Guarda la clave de la ultima respuesta para derivar el estado de carga
  const [result, setResult] = useState({ key: null, products: [], error: '' });
  const requestKey = `${search}|${category}`;
  const isLoading = result.key !== requestKey;

  useEffect(() => {
    // Evita aplicar respuestas viejas si el filtro cambia o el componente se desmonta
    let ignore = false;

    getProducts({ search, category })
      .then((products) => {
        if (!ignore) setResult({ key: requestKey, products, error: '' });
      })
      .catch((err) => {
        if (!ignore) setResult({ key: requestKey, products: [], error: err.message });
      });

    return () => {
      ignore = true;
    };
  }, [search, category, requestKey]);

  // Actualiza la query y quita la clave si el valor queda vacio
  const updateFilter = (name, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next);
  };

  const renderContent = () => {
    if (isLoading) return <p className="catalog__message">Cargando productos...</p>;
    if (result.error)
      return <p className="catalog__message catalog__message--error">{result.error}</p>;
    if (result.products.length === 0) {
      return <p className="catalog__message">No hay productos que coincidan con la busqueda</p>;
    }
    const total = result.products.length;
    return (
      <>
        <p className="catalog__count">{total === 1 ? '1 producto' : `${total} productos`}</p>
        <div className="catalog__grid">
          {result.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              // El admin no compra, sin handler el boton queda deshabilitado
              onAddToCart={isAdmin ? undefined : addItem}
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <main className="catalog">
      <div className="catalog__header">
        <div>
          <h1 className="catalog__title">Catalogo</h1>
          <p className="catalog__subtitle">Encuentra lo que necesitas y agregalo a tu carrito.</p>
        </div>
        {/* La key reinicia el texto cuando la URL cambia con el boton atras */}
        <SearchBar
          key={search}
          initialValue={search}
          onSearch={(text) => updateFilter('buscar', text)}
        />
      </div>
      <CategoryFilter value={category} onChange={(value) => updateFilter('categoria', value)} />
      {renderContent()}
    </main>
  );
};

export default Catalog;

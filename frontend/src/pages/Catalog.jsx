import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import { getProducts } from '../services/productService';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('buscar') ?? '';
  const category = searchParams.get('categoria') ?? '';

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
    return (
      <div className="catalog__grid">
        {result.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <main className="catalog">
      <h1 className="catalog__title">Catalogo de productos</h1>
      <div className="catalog__filters">
        {/* La key reinicia el texto cuando la URL cambia con el boton atras */}
        <SearchBar
          key={search}
          initialValue={search}
          onSearch={(text) => updateFilter('buscar', text)}
        />
        <CategoryFilter value={category} onChange={(value) => updateFilter('categoria', value)} />
      </div>
      {renderContent()}
    </main>
  );
};

export default Catalog;

import { PRODUCT_CATEGORIES } from '../config/productCategories';

// Botones en forma de pildora como en el mockup, "Todos" quita el filtro
const CategoryFilter = ({ value, onChange }) => {
  const options = [{ value: '', label: 'Todos' }, ...PRODUCT_CATEGORIES];

  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoria">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`category-filter__button${
            option.value === value ? ' category-filter__button--active' : ''
          }`}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

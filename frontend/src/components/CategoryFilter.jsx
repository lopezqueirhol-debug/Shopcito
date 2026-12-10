import { PRODUCT_CATEGORIES } from '../config/productCategories';

const CategoryFilter = ({ value, onChange }) => {
  return (
    <div className="category-filter">
      <label htmlFor="category-select" className="category-filter__label">
        Categoria
      </label>
      <select id="category-select" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Todas las categorias</option>
        {PRODUCT_CATEGORIES.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;

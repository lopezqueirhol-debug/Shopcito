// Selector de cantidad con limite minimo de 1 y maximo segun el stock
const QuantitySelector = ({ value, max, onChange }) => {
  return (
    <div className="quantity-selector">
      <span id="quantity-label" className="quantity-selector__label">
        Cantidad
      </span>
      <div className="quantity-selector__controls" role="group" aria-labelledby="quantity-label">
        <button
          type="button"
          className="quantity-selector__button"
          aria-label="Quitar una unidad"
          disabled={value <= 1}
          onClick={() => onChange(value - 1)}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
          </svg>
        </button>
        <span className="quantity-selector__value" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          className="quantity-selector__button"
          aria-label="Agregar una unidad"
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default QuantitySelector;

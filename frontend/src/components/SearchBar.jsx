import { useState } from 'react';

const SearchBar = ({ initialValue = '', onSearch }) => {
  const [text, setText] = useState(initialValue);

  // Busca al presionar Enter para no disparar una peticion por cada tecla
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(text.trim());
  };

  const handleChange = (event) => {
    const { value } = event.target;
    setText(value);
    // Al vaciar el campo con la x del navegador se quita la busqueda
    if (value === '') onSearch('');
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="visually-hidden">
        Buscar productos
      </label>
      <svg
        className="search-bar__icon"
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" />
      </svg>
      <input
        id="search-input"
        className="search-bar__input"
        type="search"
        value={text}
        onChange={handleChange}
        placeholder="Buscar productos"
      />
    </form>
  );
};

export default SearchBar;

import { useState } from 'react';

const SearchBar = ({ initialValue = '', onSearch }) => {
  const [text, setText] = useState(initialValue);

  // Busca solo al enviar para no disparar una peticion por cada tecla
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(text.trim());
  };

  const handleClear = () => {
    setText('');
    onSearch('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="search-bar__label">
        Buscar productos
      </label>
      <div className="search-bar__controls">
        <input
          id="search-input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Buscar por nombre"
        />
        <button type="submit">Buscar</button>
        {text && (
          <button type="button" onClick={handleClear}>
            Limpiar
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;

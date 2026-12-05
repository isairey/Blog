
import { Search, X } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';

interface BlogSearchProps {
  value?: string;
  onSearch?: (query: string) => void;
  placeholder?: string;
  showClearButton?: boolean;
  showResultCount?: boolean;
  resultCount?: number;
  className?: string;
}

export default function BlogSearch({
  value,
  onSearch,
  placeholder = 'Buscar artículos, tecnologías o temas...',
  showClearButton = true,
  showResultCount = false,
  resultCount,
  className = '',
}: BlogSearchProps) {
  const [internalQuery, setInternalQuery] = useState('');

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newQuery = event.target.value;

    if (!isControlled) {
      setInternalQuery(newQuery);
    }

    onSearch?.(newQuery);
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalQuery('');
    }

    onSearch?.('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <div className={`blog-search ${className}`.trim()}>
      <form
        className="blog-search__form"
        onSubmit={handleSubmit}
        role="search"
      >
        <Search
          className="blog-search__icon"
          size={19}
          aria-hidden="true"
        />

        <input
          type="search"
          className="blog-search__input"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          aria-label="Buscar artículos del blog"
        />

        {showClearButton && query.length > 0 && (
          <button
            type="button"
            className="blog-search__clear"
            onClick={handleClear}
            aria-label="Limpiar búsqueda"
          >
            <X size={17} aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          className="blog-search__submit"
        >
          Buscar
        </button>
      </form>

      {showResultCount && typeof resultCount === 'number' && (
        <p className="blog-search__results" aria-live="polite">
          {resultCount === 1
            ? 'Se encontró 1 artículo'
            : `Se encontraron ${resultCount} artículos`}
        </p>
      )}
    </div>
  );
}

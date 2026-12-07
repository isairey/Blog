
import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Search,
  X,
  Command,
  ArrowRight,
  FileSearch,
} from 'lucide-react';

import './BlogSearch.css';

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

  const hasQuery = query.trim().length > 0;
  const hasResultCount = typeof resultCount === 'number';

  const containerClassName = [
    'blog-search',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={containerClassName}>
      <div className="blog-search__heading">
        <div className="blog-search__heading-icon">
          <FileSearch size={22} strokeWidth={2.2} />
        </div>

        <div className="blog-search__heading-content">
          <span className="blog-search__eyebrow">
            ENCUENTRA LO QUE BUSCAS
          </span>

          <h3 className="blog-search__title">
            Explora el conocimiento
            <span>.</span>
          </h3>

          <p className="blog-search__description">
            Busca artículos, proyectos, tecnologías y conceptos.
          </p>
        </div>

        <span className="blog-search__index" aria-hidden="true">
          SEARCH / 01
        </span>
      </div>

      <form
        className="blog-search__form"
        onSubmit={handleSubmit}
        role="search"
      >
        <div className="blog-search__input-area">
          <div className="blog-search__icon-wrapper">
            <Search
              className="blog-search__icon"
              size={22}
              strokeWidth={2.4}
              aria-hidden="true"
            />
          </div>

          <input
            type="search"
            className="blog-search__input"
            placeholder={placeholder}
            value={query}
            onChange={handleChange}
            aria-label="Buscar artículos del blog"
          />

          {showClearButton && hasQuery && (
            <button
              type="button"
              className="blog-search__clear"
              onClick={handleClear}
              aria-label="Limpiar búsqueda"
              title="Limpiar búsqueda"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}

          <div className="blog-search__shortcut" aria-hidden="true">
            <Command size={13} />
            <span>K</span>
          </div>
        </div>

        <button
          type="submit"
          className="blog-search__submit"
          aria-label="Buscar artículos"
        >
          <span>Buscar</span>

          <ArrowRight
            size={19}
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </button>
      </form>

      <div className="blog-search__footer">
        <div className="blog-search__hint">
          <span className="blog-search__hint-dot" />

          <span>
            {hasQuery
              ? 'Búsqueda en curso'
              : 'Escribe una palabra clave para comenzar'}
          </span>
        </div>

        {showResultCount && hasResultCount && (
          <p
            className="blog-search__results"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="blog-search__results-number">
              {resultCount}
            </span>

            <span>
              {resultCount === 1
                ? 'artículo encontrado'
                : 'artículos encontrados'}
            </span>
          </p>
        )}
      </div>
    </section>
  );
}

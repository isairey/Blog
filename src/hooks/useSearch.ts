
import { useMemo, useState } from 'react';
import { useDebounce } from './useDebounce';

export function useSearch<T>(
  items: T[],
  searchKeys: (keyof T)[],
  delay = 300
) {
  const [query, setQuery] = useState('');

  const debouncedQuery = useDebounce(query, delay);

  const results = useMemo(() => {
    const normalizedQuery = debouncedQuery
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    if (!normalizedQuery) {
      return items;
    }

    return items.filter((item) =>
      searchKeys.some((key) => {
        const value = item[key];

        if (
          typeof value !== 'string' &&
          typeof value !== 'number'
        ) {
          return false;
        }

        const normalizedValue = String(value)
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();

        return normalizedValue.includes(normalizedQuery);
      })
    );
  }, [items, searchKeys, debouncedQuery]);

  const clearSearch = () => {
    setQuery('');
  };

  return {
    query,
    setQuery,
    results,
    clearSearch,
    isSearching: query !== debouncedQuery,
    hasResults: results.length > 0,
    resultCount: results.length,
  };
}

export default useSearch;


import { useCallback, useState } from 'react';

type SetValue<T> = T | ((previous: T) => T);

export function useLocalStorage<T>(
  key: string,
  initialValue: T
) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;

    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) as T : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: SetValue<T>) => {
    setStoredValue((previous) => {
      const nextValue =
        typeof value === 'function'
          ? (value as (previous: T) => T)(previous)
          : value;

      try {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      } catch (error) {
        console.error('No se pudo guardar en localStorage:', error);
      }

      return nextValue;
    });
  }, [key]);

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('No se pudo eliminar de localStorage:', error);
    }

    setStoredValue(initialValue);
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue] as const;
}

export default useLocalStorage;

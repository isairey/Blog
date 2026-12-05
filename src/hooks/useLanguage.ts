
import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

export const SUPPORTED_LANGUAGES = {
  ES: 'es',
  EN: 'en',
} as const;

export type Language =
  (typeof SUPPORTED_LANGUAGES)[keyof typeof SUPPORTED_LANGUAGES];

export type TranslationDictionary = Record<string, string>;

export type LanguageTranslations = Record<
  Language,
  TranslationDictionary
>;

export interface UseLanguageReturn {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isSpanish: boolean;
  isEnglish: boolean;
  t: (key: string) => string;
}

const LANGUAGE_STORAGE_KEY = 'devblog-language';

const DEFAULT_LANGUAGE: Language = 'es';

/**
 * Detecta el idioma preferido del navegador.
 */
function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  const browserLanguage = navigator.language
    .toLowerCase()
    .split('-')[0];

  return browserLanguage === 'en' ? 'en' : 'es';
}

/**
 * useLanguage
 *
 * Gestiona el idioma de la aplicación.
 *
 * Características:
 * - Español e inglés.
 * - Persistencia mediante localStorage.
 * - Detección inicial del idioma del navegador.
 * - Cambio rápido de idioma.
 * - Función de traducción mediante diccionarios.
 */
export function useLanguage(
  translations?: LanguageTranslations,
): UseLanguageReturn {
  const initialLanguage = useMemo(
    () => detectBrowserLanguage(),
    [],
  );

  const [language, setStoredLanguage] = useLocalStorage<Language>(
    LANGUAGE_STORAGE_KEY,
    initialLanguage,
  );

  const setLanguage = useCallback(
    (nextLanguage: Language) => {
      if (
        nextLanguage !== SUPPORTED_LANGUAGES.ES &&
        nextLanguage !== SUPPORTED_LANGUAGES.EN
      ) {
        return;
      }

      setStoredLanguage(nextLanguage);

      document.documentElement.lang = nextLanguage;
    },
    [setStoredLanguage],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'es' ? 'en' : 'es');
  }, [language, setLanguage]);

  const t = useCallback(
    (key: string): string => {
      return translations?.[language]?.[key] ?? key;
    },
    [language, translations],
  );

  return {
    language,
    setLanguage,
    toggleLanguage,
    isSpanish: language === 'es',
    isEnglish: language === 'en',
    t,
  };
}

export default useLanguage;

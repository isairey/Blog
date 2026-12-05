
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/* ==========================================================================
   TYPES
   ========================================================================== */

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  isDark: boolean;
  isLight: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/* ==========================================================================
   CONSTANTS
   ========================================================================== */

const THEME_STORAGE_KEY = 'devblog-theme';

const DEFAULT_THEME: Theme = 'system';

/* ==========================================================================
   CONTEXT
   ========================================================================== */

const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);

/* ==========================================================================
   HELPERS
   ========================================================================== */

function isValidTheme(value: string | null): value is Theme {
  return (
    value === 'light' ||
    value === 'dark' ||
    value === 'system'
  );
}

function getStoredTheme(): Theme {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME;
  }

  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    return isValidTheme(storedTheme)
      ? storedTheme
      : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

/* ==========================================================================
   PROVIDER
   ========================================================================== */

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  const [systemTheme, setSystemTheme] = useState<
    'light' | 'dark'
  >(getSystemTheme);

  const resolvedTheme =
    theme === 'system' ? systemTheme : theme;

  /* ------------------------------------------------------------------------
     Listen to system theme changes
     ------------------------------------------------------------------------ */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    );

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };

    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  /* ------------------------------------------------------------------------
     Apply theme to document
     ------------------------------------------------------------------------ */

  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute('data-theme', theme);
    root.style.colorScheme = resolvedTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [theme, resolvedTheme]);

  /* ------------------------------------------------------------------------
     Theme actions
     ------------------------------------------------------------------------ */

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((currentTheme) => {
      const currentResolved =
        currentTheme === 'system'
          ? getSystemTheme()
          : currentTheme;

      return currentResolved === 'dark' ? 'light' : 'dark';
    });
  }, []);

  /* ------------------------------------------------------------------------
     Context value
     ------------------------------------------------------------------------ */

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      isDark: resolvedTheme === 'dark',
      isLight: resolvedTheme === 'light',
      setTheme,
      toggleTheme,
    }),
    [theme, resolvedTheme, setTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/* ==========================================================================
   HOOK
   ========================================================================== */

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useTheme must be used inside a ThemeProvider'
    );
  }

  return context;
}

export default ThemeContext;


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

interface AppContextValue {
  isInitialized: boolean;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  initializeApp: () => void;
}

/* ==========================================================================
   CONTEXT
   ========================================================================== */

const AppContext = createContext<AppContextValue | undefined>(
  undefined
);

/* ==========================================================================
   PROVIDER
   ========================================================================== */

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  /* ------------------------------------------------------------------------
     Initialize application
     ------------------------------------------------------------------------ */

  const initializeApp = useCallback(() => {
    setIsInitialized(true);
  }, []);

  /* ------------------------------------------------------------------------
     Loading state
     ------------------------------------------------------------------------ */

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  /* ------------------------------------------------------------------------
     Initial application setup
     ------------------------------------------------------------------------ */

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  /* ------------------------------------------------------------------------
     Context value
     ------------------------------------------------------------------------ */

  const value = useMemo<AppContextValue>(
    () => ({
      isInitialized,
      isLoading,
      setLoading,
      initializeApp,
    }),
    [isInitialized, isLoading, setLoading, initializeApp]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

/* ==========================================================================
   HOOK
   ========================================================================== */

export function useApp(): AppContextValue {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp must be used inside an AppProvider'
    );
  }

  return context;
}

export default AppContext;

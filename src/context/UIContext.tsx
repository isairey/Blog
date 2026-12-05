
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

/* ==========================================================================
   TYPES
   ========================================================================== */

export type ToastType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration: number;
}

interface UIContextValue {
  isMobileMenuOpen: boolean;
  activeModal: string | null;
  toasts: Toast[];

  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;

  openModal: (modalId: string) => void;
  closeModal: () => void;

  showToast: (
    message: string,
    type?: ToastType,
    duration?: number
  ) => void;

  removeToast: (id: string) => void;
  clearToasts: () => void;
}

/* ==========================================================================
   CONTEXT
   ========================================================================== */

const UIContext = createContext<UIContextValue | undefined>(
  undefined
);

/* ==========================================================================
   PROVIDER
   ========================================================================== */

interface UIProviderProps {
  children: ReactNode;
}

export function UIProvider({ children }: UIProviderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [activeModal, setActiveModal] = useState<string | null>(
    null
  );

  const [toasts, setToasts] = useState<Toast[]>([]);

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */

  const openMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((previous) => !previous);
  }, []);

  /* ------------------------------------------------------------------------
     Modal management
     ------------------------------------------------------------------------ */

  const openModal = useCallback((modalId: string) => {
    setActiveModal(modalId);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  /* ------------------------------------------------------------------------
     Toast notifications
     ------------------------------------------------------------------------ */

  const removeToast = useCallback((id: string) => {
    setToasts((previous) =>
      previous.filter((toast) => toast.id !== id)
    );
  }, []);

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = 'info',
      duration = 4000
    ) => {
      const id = crypto.randomUUID();

      const toast: Toast = {
        id,
        message,
        type,
        duration,
      };

      setToasts((previous) => [...previous, toast]);

      if (duration > 0) {
        window.setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  /* ------------------------------------------------------------------------
     Context value
     ------------------------------------------------------------------------ */

  const value = useMemo<UIContextValue>(
    () => ({
      isMobileMenuOpen,
      activeModal,
      toasts,

      openMobileMenu,
      closeMobileMenu,
      toggleMobileMenu,

      openModal,
      closeModal,

      showToast,
      removeToast,
      clearToasts,
    }),
    [
      isMobileMenuOpen,
      activeModal,
      toasts,
      openMobileMenu,
      closeMobileMenu,
      toggleMobileMenu,
      openModal,
      closeModal,
      showToast,
      removeToast,
      clearToasts,
    ]
  );

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
}

/* ==========================================================================
   HOOK
   ========================================================================== */

export function useUI(): UIContextValue {
  const context = useContext(UIContext);

  if (!context) {
    throw new Error(
      'useUI must be used inside a UIProvider'
    );
  }

  return context;
}

export default UIContext;

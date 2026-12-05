
/**
 * DevBlog - Custom Hooks
 *
 * Exportación centralizada de todos los hooks
 * reutilizables de la aplicación.
 */

// ============================================
// STORAGE
// ============================================

export {
  useLocalStorage,
} from './useLocalStorage';

// ============================================
// PERFORMANCE
// ============================================

export {
  useDebounce,
} from './useDebounce';

// ============================================
// MEDIA QUERIES
// ============================================

export {
  useMediaQuery,
} from './useMediaQuery';

// ============================================
// SCROLL
// ============================================

export {
  useScroll,
} from './useScroll';

export {
  useReadingProgress,
} from './useReadingProgress';

// ============================================
// DOM INTERACTIONS
// ============================================

export {
  useClickOutside,
} from './useClickOutside';

export {
  useIntersectionObserver,
} from './useIntersectionObserver';

// ============================================
// DOCUMENT
// ============================================

export {
  useDocumentTitle,
} from './useDocumentTitle';

export {
  useSEO,
} from './useSEO';

// ============================================
// CLIPBOARD
// ============================================

export {
  useClipboard,
} from './useClipboard';

export {
  useCopyToClipboard,
} from './useCopyToClipboard';

// ============================================
// STATE
// ============================================

export {
  useToggle,
} from './useToggle';

// ============================================
// PAGINATION
// ============================================

export {
  usePagination,
} from './usePagination';

// ============================================
// SEARCH
// ============================================

export {
  useSearch,
} from './useSearch';

// ============================================
// KEYBOARD
// ============================================

export {
  useKeyboard,
} from './useKeyboard';

export {
  useKeyboardShortcut,
} from './useKeyboardShortcut';

// ============================================
// NETWORK
// ============================================

export {
  useOnlineStatus,
} from './useOnlineStatus';

// ============================================
// WINDOW
// ============================================

export {
  useWindowSize,
} from './useWindowSize';

// ============================================
// LANGUAGE
// ============================================

export {
  useLanguage,
  SUPPORTED_LANGUAGES,
} from './useLanguage';

export type {
  Language,
  TranslationDictionary,
  LanguageTranslations,
  UseLanguageReturn,
} from './useLanguage';

// ============================================
// READING TIME
// ============================================

export {
  useReadingTime,
} from './useReadingTime';

export type {
  UseReadingTimeOptions,
  UseReadingTimeReturn,
} from './useReadingTime';

// ============================================
// THEME
// ============================================

export {
  useTheme,
} from './useTheme';

export type {
  Theme,
} from './useTheme';

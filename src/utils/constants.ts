
/**
 * DevBlog
 * Global Application Constants
 *
 * Centralized configuration for the application.
 */

// ============================================
// APPLICATION
// ============================================

export const APP_CONFIG = {
  name: 'DevBlog',
  title: 'DevBlog | Isai Reyes Peña',
  description:
    'Portafolio y blog personal de Isai Reyes Peña. Desarrollo Full Stack, ingeniería de software, inteligencia artificial y tecnología.',
  author: 'Isai Reyes Peña',
  username: 'DevSnow',
  language: 'es',
  locale: 'es-MX',
  timezone: 'America/Mexico_City',
  url: 'https://devblog.dev',
  version: '1.0.0',
} as const;

// ============================================
// PROFILE
// ============================================

export const PROFILE_CONFIG = {
  name: 'Isai Reyes Peña',
  username: 'DevSnow',
  title: 'Desarrollador Full Stack',
  location: 'México',
  avatar: '/images/avatar.png',
  social: {
    github: 'https://github.com/isairey',
  },
} as const;

// ============================================
// ROUTES
// ============================================

export const ROUTES = {
  HOME: '/',
  ABOUT: '/#about',
  PROJECTS: '/#projects',
  EXPERIENCE: '/#experience',
  TECHNOLOGIES: '/#technologies',
  FUNDAMENTALS: '/#fundamentals',
  BLOG: '/#blog',
  CONTACT: '/#contact',
  NOT_FOUND: '*',
} as const;

// ============================================
// PAGINATION
// ============================================

export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 6,
  ARTICLES_PAGE_SIZE: 6,
  PROJECTS_PAGE_SIZE: 6,
  MAX_PAGE_SIZE: 24,
} as const;

// ============================================
// CONTENT
// ============================================

export const CONTENT_CONFIG = {
  MAX_TITLE_LENGTH: 100,
  MAX_EXCERPT_LENGTH: 250,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_TAGS_PER_ARTICLE: 10,
  MAX_FEATURED_PROJECTS: 6,
  DEFAULT_LANGUAGE: 'es',
} as const;

// ============================================
// READING
// ============================================

export const READING_CONFIG = {
  WORDS_PER_MINUTE: 200,
  MIN_READING_TIME: 1,
  DEFAULT_READING_TIME: 1,
} as const;

// ============================================
// DATE AND TIME
// ============================================

export const DATE_CONFIG = {
  LOCALE: 'es-MX',
  TIMEZONE: 'America/Mexico_City',
  DATE_FORMAT: {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  },
  SHORT_DATE_FORMAT: {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  },
} as const;

// ============================================
// ANIMATION
// ============================================

export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },
  DELAY: {
    NONE: 0,
    SHORT: 100,
    NORMAL: 200,
    LONG: 400,
  },
  EASING: {
    DEFAULT: 'ease',
    SMOOTH: 'ease-in-out',
    ENTRANCE: 'ease-out',
    EXIT: 'ease-in',
  },
} as const;

// ============================================
// UI
// ============================================

export const UI_CONFIG = {
  SCROLL_OFFSET: 80,
  MOBILE_BREAKPOINT: 768,
  TABLET_BREAKPOINT: 1024,
  DESKTOP_BREAKPOINT: 1280,
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 300,
} as const;

// ============================================
// THEME
// ============================================

export const THEME_CONFIG = {
  DEFAULT: 'light',
  STORAGE_KEY: 'devblog-theme',
  OPTIONS: ['light', 'dark', 'system'],
} as const;

// ============================================
// STORAGE
// ============================================

export const STORAGE_KEYS = {
  THEME: 'devblog-theme',
  LANGUAGE: 'devblog-language',
  COOKIE_CONSENT: 'devblog-cookie-consent',
} as const;

// ============================================
// API
// ============================================

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL ?? '',
  TIMEOUT: 10000,
  DEFAULT_HEADERS: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
} as const;

// ============================================
// VALIDATION
// ============================================

export const VALIDATION_CONFIG = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL_REGEX: /^https?:\/\/.+/i,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 80,
  MIN_MESSAGE_LENGTH: 10,
  MAX_MESSAGE_LENGTH: 2000,
} as const;

// ============================================
// EXTERNAL LINKS
// ============================================

export const EXTERNAL_LINKS = {
  GITHUB: 'https://github.com/isairey',
} as const;

// ============================================
// ACCESSIBILITY
// ============================================

export const ACCESSIBILITY_CONFIG = {
  REDUCED_MOTION_QUERY: '(prefers-reduced-motion: reduce)',
  FOCUS_VISIBLE_CLASS: 'focus-visible',
  SKIP_TO_CONTENT_ID: 'main-content',
} as const;

// ============================================
// DEFAULT VALUES
// ============================================

export const DEFAULTS = {
  AVATAR: '/images/avatar.png',
  PROJECT_IMAGE: '/images/projects/default-project.png',
  ARTICLE_IMAGE: '/images/backgrounds/default-article.png',
  LANGUAGE: 'es',
  THEME: 'light',
} as const;

// ============================================
// HTTP
// ============================================

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// ============================================
// EXPORT TYPES
// ============================================

export type ThemeOption = (typeof THEME_CONFIG.OPTIONS)[number];

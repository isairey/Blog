
/**
 * DevBlog - Utilities
 *
 * Central export file for utility functions, constants and types.
 *
 * This file provides a single entry point for:
 * - Date utilities
 * - Number and formatting utilities
 * - String utilities
 * - Validation utilities
 * - URL utilities
 * - Reading time utilities
 * - Article utilities
 * - Project utilities
 * - SEO utilities
 * - Application constants
 */

// ============================================
// CONSTANTS
// ============================================

export * from './constants';

// ============================================
// DATE UTILITIES
// ============================================

export * from './date.utils';

// ============================================
// FORMAT UTILITIES
// ============================================

export * from './format.utils';

// ============================================
// STRING UTILITIES
// ============================================

export * from './string.utils';

// ============================================
// VALIDATION UTILITIES
// ============================================

export * from './validation.utils';

// ============================================
// URL UTILITIES
// ============================================

export * from './url.utils';

// ============================================
// READING TIME UTILITIES
// ============================================


export {
  countWords as countReadingWords,
  countArticleWords,
  countMarkdownWords,
  countHTMLWords,
  countMDXWords,
  calculateReadingTime,
  getTextReadingTime,
  getArticleReadingTime,
  getMarkdownReadingTime,
  getHTMLReadingTime,
  getMDXReadingTime,
  formatReadingTime,
  formatShortReadingTime,
  formatDetailedReadingTime,
  getReadingTimeDetails,
  getReadingStatistics,
  hasReadableContent,
  meetsMinimumWordCount,
  exceedsMaximumWordCount,
} from './reading-time.utils';

export type {
  ReadingTimeOptions,
  ReadingTimeResult,
  ReadingStatistics,
} from './reading-time.utils';

export { default as readingTimeUtils } from './reading-time.utils';


// ============================================
// ARTICLE UTILITIES
// ============================================

export * from './article.utils';

// ============================================
// PROJECT UTILITIES
// ============================================

export * from './project.utils';

// ============================================
// SEO UTILITIES
// ============================================

export * from './seo.utils';

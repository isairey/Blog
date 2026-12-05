
/**
 * DevBlog
 * Reading Time Utilities
 *
 * Calculates estimated reading time for articles
 * supporting Markdown, HTML and MDX content.
 */

import type { ArticleContent } from '../types/article.types';
import { READING_CONFIG } from './constants';

// ============================================
// TYPES
// ============================================

export interface ReadingTimeOptions {
  wordsPerMinute?: number;
  minimumMinutes?: number;
}

export interface ReadingTimeResult {
  words: number;
  minutes: number;
  seconds: number;
  text: string;
  formattedTime: string;
}

export interface ReadingStatistics {
  words: number;
  characters: number;
  charactersWithoutSpaces: number;
  paragraphs: number;
  sentences: number;
  minutes: number;
}

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_WORDS_PER_MINUTE =
  READING_CONFIG.WORDS_PER_MINUTE;

const DEFAULT_MINIMUM_MINUTES =
  READING_CONFIG.MIN_READING_TIME;

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Normalizes whitespace in a text.
 */
const normalizeText = (text: string): string => {
  return text.replace(/\s+/g, ' ').trim();
};

/**
 * Removes code blocks from Markdown content.
 */
const removeMarkdownCodeBlocks = (text: string): string => {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`]*`/g, ' ');
};

/**
 * Removes HTML comments.
 */
const removeHTMLComments = (text: string): string => {
  return text.replace(/<!--[\s\S]*?-->/g, ' ');
};

/**
 * Removes HTML tags.
 */
const removeHTMLTags = (text: string): string => {
  return text.replace(/<[^>]*>/g, ' ');
};

/**
 * Removes Markdown syntax while preserving readable text.
 */
const removeMarkdownSyntax = (text: string): string => {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, ' $1 ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/^\s*[-*_]{3,}\s*$/gm, ' ')
    .replace(/\\([\\`*_{}\[\]()#+\-.!>])/g, '$1');
};

/**
 * Removes common MDX expressions and JSX tags.
 *
 * This is a lightweight text extractor, not an MDX compiler.
 */
const removeMDXSyntax = (text: string): string => {
  return text
    .replace(/<([A-Z][A-Za-z0-9.]*)\b[^>]*\/>/g, ' ')
    .replace(/<\/?[A-Z][A-Za-z0-9.]*(?:\s[^>]*)?>/g, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/\{[^{}]*\}/g, ' ');
};

/**
 * Decodes common HTML entities.
 */
const decodeHTMLEntities = (text: string): string => {
  const entities: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&copy;': '©',
    '&reg;': '®',
  };

  return text.replace(
    /&(?:amp|lt|gt|quot|#39|apos|nbsp|copy|reg);/g,
    (entity) => entities[entity] ?? entity,
  );
};

/**
 * Extracts readable text from article content.
 */
const extractReadableText = (
  content: string,
  format: ArticleContent['format'],
): string => {
  let text = content;

  if (format === 'html') {
    text = removeHTMLComments(text);
    text = removeHTMLTags(text);
  }

  if (format === 'markdown') {
    text = removeMarkdownCodeBlocks(text);
    text = removeHTMLComments(text);
    text = removeHTMLTags(text);
    text = removeMarkdownSyntax(text);
  }

  if (format === 'mdx') {
    text = removeMarkdownCodeBlocks(text);
    text = removeHTMLComments(text);
    text = removeMDXSyntax(text);
    text = removeHTMLTags(text);
    text = removeMarkdownSyntax(text);
  }

  return normalizeText(decodeHTMLEntities(text));
};

// ============================================
// WORD COUNT
// ============================================

/**
 * Counts the words in plain text.
 */
export const countWords = (text: string): number => {
  const normalized = normalizeText(text);

  if (!normalized) return 0;

  return normalized.split(' ').length;
};

/**
 * Counts the words in article content.
 */
export const countArticleWords = (
  content: ArticleContent,
): number => {
  const readableText = extractReadableText(
    content.body,
    content.format,
  );

  return countWords(readableText);
};

/**
 * Counts words in Markdown content.
 */
export const countMarkdownWords = (content: string): number => {
  return countWords(
    extractReadableText(content, 'markdown'),
  );
};

/**
 * Counts words in HTML content.
 */
export const countHTMLWords = (content: string): number => {
  return countWords(
    extractReadableText(content, 'html'),
  );
};

/**
 * Counts words in MDX content.
 */
export const countMDXWords = (content: string): number => {
  return countWords(
    extractReadableText(content, 'mdx'),
  );
};

// ============================================
// READING TIME CALCULATION
// ============================================

/**
 * Calculates estimated reading time in minutes.
 */
export const calculateReadingTime = (
  words: number,
  options: ReadingTimeOptions = {},
): number => {
  if (!Number.isFinite(words) || words <= 0) {
    return 0;
  }

  const wordsPerMinute =
    options.wordsPerMinute ?? DEFAULT_WORDS_PER_MINUTE;

  const minimumMinutes =
    options.minimumMinutes ?? DEFAULT_MINIMUM_MINUTES;

  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute <= 0) {
    return 0;
  }

  if (!Number.isFinite(minimumMinutes) || minimumMinutes < 0) {
    return 0;
  }

  const minutes = words / wordsPerMinute;

  return Math.max(
    minimumMinutes,
    Math.ceil(minutes),
  );
};

/**
 * Calculates reading time from plain text.
 */
export const getTextReadingTime = (
  text: string,
  options: ReadingTimeOptions = {},
): number => {
  return calculateReadingTime(countWords(text), options);
};

/**
 * Calculates reading time from article content.
 */
export const getArticleReadingTime = (
  content: ArticleContent,
  options: ReadingTimeOptions = {},
): number => {
  const words = countArticleWords(content);

  return calculateReadingTime(words, options);
};

/**
 * Calculates reading time from Markdown.
 */
export const getMarkdownReadingTime = (
  content: string,
  options: ReadingTimeOptions = {},
): number => {
  return getTextReadingTime(
    extractReadableText(content, 'markdown'),
    options,
  );
};

/**
 * Calculates reading time from HTML.
 */
export const getHTMLReadingTime = (
  content: string,
  options: ReadingTimeOptions = {},
): number => {
  return getTextReadingTime(
    extractReadableText(content, 'html'),
    options,
  );
};

/**
 * Calculates reading time from MDX.
 */
export const getMDXReadingTime = (
  content: string,
  options: ReadingTimeOptions = {},
): number => {
  return getTextReadingTime(
    extractReadableText(content, 'mdx'),
    options,
  );
};

// ============================================
// READING TIME FORMATTING
// ============================================

/**
 * Formats reading time in minutes.
 *
 * Example: 5 -> 5 min de lectura
 */
export const formatReadingTime = (minutes: number): string => {
  if (!Number.isFinite(minutes) || minutes < 0) {
    return '';
  }

  const roundedMinutes = Math.ceil(minutes);

  if (roundedMinutes === 1) {
    return '1 min de lectura';
  }

  return `${roundedMinutes} min de lectura`;
};

/**
 * Formats reading time in a short format.
 *
 * Example: 5 -> 5 min
 */
export const formatShortReadingTime = (
  minutes: number,
): string => {
  if (!Number.isFinite(minutes) || minutes < 0) {
    return '';
  }

  return `${Math.ceil(minutes)} min`;
};

/**
 * Formats reading time with minutes and seconds.
 */
export const formatDetailedReadingTime = (
  seconds: number,
): string => {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '';
  }

  const totalSeconds = Math.ceil(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  if (minutes === 0) {
    return `${remainingSeconds} seg de lectura`;
  }

  if (remainingSeconds === 0) {
    return `${minutes} min de lectura`;
  }

  return `${minutes} min ${remainingSeconds} seg de lectura`;
};

// ============================================
// READING TIME DETAILS
// ============================================

/**
 * Returns complete reading time information.
 */
export const getReadingTimeDetails = (
  content: ArticleContent,
  options: ReadingTimeOptions = {},
): ReadingTimeResult => {
  const words = countArticleWords(content);

  const minutes = calculateReadingTime(words, options);

  const wordsPerMinute =
    options.wordsPerMinute ?? DEFAULT_WORDS_PER_MINUTE;

  const seconds =
    words > 0 && Number.isFinite(wordsPerMinute) && wordsPerMinute > 0
      ? Math.ceil((words / wordsPerMinute) * 60)
      : 0;

  return {
    words,
    minutes,
    seconds,
    text: formatReadingTime(minutes),
    formattedTime: formatDetailedReadingTime(seconds),
  };
};

/**
 * Returns complete text statistics.
 */
export const getReadingStatistics = (
  content: ArticleContent,
  options: ReadingTimeOptions = {},
): ReadingStatistics => {
  const readableText = extractReadableText(
    content.body,
    content.format,
  );

  const words = countWords(readableText);

  const paragraphs = readableText
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim().length > 0)
    .length;

  const sentences = readableText
    .split(/[.!?]+/)
    .filter((sentence) => sentence.trim().length > 0)
    .length;

  return {
    words,
    characters: content.body.length,
    charactersWithoutSpaces: content.body.replace(/\s/g, '').length,
    paragraphs,
    sentences,
    minutes: calculateReadingTime(words, options),
  };
};

// ============================================
// CONTENT VALIDATION
// ============================================

/**
 * Checks whether article content contains readable text.
 */
export const hasReadableContent = (
  content: ArticleContent,
): boolean => {
  return countArticleWords(content) > 0;
};

/**
 * Checks whether an article meets a minimum word count.
 */
export const meetsMinimumWordCount = (
  content: ArticleContent,
  minimumWords: number,
): boolean => {
  if (!Number.isFinite(minimumWords) || minimumWords < 0) {
    return false;
  }

  return countArticleWords(content) >= minimumWords;
};

/**
 * Checks whether an article exceeds a maximum word count.
 */
export const exceedsMaximumWordCount = (
  content: ArticleContent,
  maximumWords: number,
): boolean => {
  if (!Number.isFinite(maximumWords) || maximumWords < 0) {
    return false;
  }

  return countArticleWords(content) > maximumWords;
};

// ============================================
// EXPORTS
// ============================================

export default {
  countWords,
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
};



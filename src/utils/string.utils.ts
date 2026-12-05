
/**
 * DevBlog
 * String Utilities
 *
 * Reusable functions for string manipulation,
 * text processing, normalization and formatting.
 */

// ============================================
// TYPES
// ============================================

export interface TruncateOptions {
  length?: number;
  suffix?: string;
  preserveWords?: boolean;
}

export interface SlugOptions {
  lowercase?: boolean;
  separator?: string;
  preserveNumbers?: boolean;
}

export interface HighlightMatch {
  start: number;
  end: number;
  text: string;
}

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_TRUNCATE_LENGTH = 150;
const DEFAULT_TRUNCATE_SUFFIX = '...';
const DEFAULT_SLUG_SEPARATOR = '-';

// ============================================
// BASIC STRING HELPERS
// ============================================

/**
 * Checks whether a value is a non-empty string.
 */
export const isNonEmptyString = (value: unknown): value is string => {
  return typeof value === 'string' && value.trim().length > 0;
};

/**
 * Removes whitespace from the beginning and end.
 */
export const trimString = (value: string): string => {
  return value.trim();
};

/**
 * Removes extra spaces between words.
 */
export const normalizeWhitespace = (value: string): string => {
  return value.replace(/\s+/g, ' ').trim();
};

/**
 * Converts a string to lowercase.
 */
export const toLowerCase = (value: string): string => {
  return value.toLocaleLowerCase('es-MX');
};

/**
 * Converts a string to uppercase.
 */
export const toUpperCase = (value: string): string => {
  return value.toLocaleUpperCase('es-MX');
};

/**
 * Capitalizes the first character.
 */
export const capitalizeFirst = (value: string): string => {
  if (!value) return '';

  return value.charAt(0).toLocaleUpperCase('es-MX') + value.slice(1);
};

/**
 * Capitalizes the first character of every word.
 */
export const capitalizeWords = (value: string): string => {
  if (!value) return '';

  return normalizeWhitespace(value)
    .toLocaleLowerCase('es-MX')
    .replace(/(^|\s)\S/g, (character) =>
      character.toLocaleUpperCase('es-MX'),
    );
};

/**
 * Reverses a string while preserving Unicode characters.
 */
export const reverseString = (value: string): string => {
  return Array.from(value).reverse().join('');
};

// ============================================
// SLUG GENERATION
// ============================================

/**
 * Removes accents and diacritical marks.
 */
export const removeAccents = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

/**
 * Generates a URL-friendly slug.
 *
 * Example:
 * "Introducción a React y TypeScript"
 * -> "introduccion-a-react-y-typescript"
 */
export const slugify = (
  value: string,
  options: SlugOptions = {},
): string => {
  if (!value) return '';

  const {
    lowercase = true,
    separator = DEFAULT_SLUG_SEPARATOR,
    preserveNumbers = true,
  } = options;

  let result = removeAccents(value.trim());

  result = result.replace(/[^a-zA-Z0-9\s_-]/g, '');

  if (!preserveNumbers) {
    result = result.replace(/\d/g, '');
  }

  result = result
    .replace(/[\s_-]+/g, separator)
    .replace(new RegExp(`^${escapeRegExp(separator)}+|${escapeRegExp(separator)}+$`, 'g'), '');

  return lowercase ? result.toLowerCase() : result;
};

/**
 * Escapes special regular expression characters.
 */
const escapeRegExp = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Converts a slug into a readable title.
 *
 * Example:
 * "introduccion-a-react"
 * -> "Introduccion A React"
 */
export const slugToTitle = (slug: string): string => {
  if (!slug) return '';

  return capitalizeWords(
    slug.replace(/[-_]+/g, ' '),
  );
};

// ============================================
// TEXT TRUNCATION
// ============================================

/**
 * Truncates a string to a maximum length.
 */
export const truncateText = (
  value: string,
  options: TruncateOptions = {},
): string => {
  if (!value) return '';

  const {
    length = DEFAULT_TRUNCATE_LENGTH,
    suffix = DEFAULT_TRUNCATE_SUFFIX,
    preserveWords = false,
  } = options;

  const safeLength = Math.max(0, Math.floor(length));

  if (value.length <= safeLength) return value;

  if (safeLength === 0) return '';

  if (preserveWords) {
    const truncated = value.slice(0, safeLength);
    const lastSpace = truncated.lastIndexOf(' ');

    if (lastSpace > 0) {
      return `${truncated.slice(0, lastSpace).trimEnd()}${suffix}`;
    }
  }

  return `${value.slice(0, safeLength).trimEnd()}${suffix}`;
};

/**
 * Truncates a string at a word boundary.
 */
export const truncateWords = (
  value: string,
  maxWords = 20,
  suffix = '...',
): string => {
  if (!value) return '';

  const words = normalizeWhitespace(value).split(' ');

  if (words.length <= maxWords) return value;

  const safeMaxWords = Math.max(0, Math.floor(maxWords));

  if (safeMaxWords === 0) return suffix;

  return `${words.slice(0, safeMaxWords).join(' ')}${suffix}`;
};

// ============================================
// TEXT CLEANING
// ============================================

/**
 * Removes HTML tags from a string.
 */
export const stripHtml = (value: string): string => {
  if (!value) return '';

  return value.replace(/<[^>]*>/g, '');
};

/**
 * Removes HTML tags and normalizes whitespace.
 */
export const cleanHtmlText = (value: string): string => {
  return normalizeWhitespace(stripHtml(value));
};

/**
 * Removes special characters while preserving letters and numbers.
 */
export const removeSpecialCharacters = (value: string): string => {
  return value.replace(/[^\p{L}\p{N}\s]/gu, '');
};

/**
 * Removes all whitespace from a string.
 */
export const removeWhitespace = (value: string): string => {
  return value.replace(/\s/g, '');
};

/**
 * Removes line breaks from a string.
 */
export const removeLineBreaks = (value: string): string => {
  return value.replace(/[\r\n]+/g, ' ').trim();
};

/**
 * Removes duplicate spaces and line breaks.
 */
export const cleanText = (value: string): string => {
  return normalizeWhitespace(removeLineBreaks(value));
};

// ============================================
// SEARCH AND MATCHING
// ============================================

/**
 * Checks whether a text contains a search term.
 * The comparison ignores accents and letter case.
 */
export const containsText = (
  text: string,
  search: string,
): boolean => {
  if (!search.trim()) return true;

  const normalizedText = removeAccents(text).toLowerCase();
  const normalizedSearch = removeAccents(search).toLowerCase();

  return normalizedText.includes(normalizedSearch);
};

/**
 * Checks whether a text starts with a specific value.
 */
export const startsWithText = (
  text: string,
  search: string,
  ignoreCase = true,
): boolean => {
  if (ignoreCase) {
    return text.toLowerCase().startsWith(search.toLowerCase());
  }

  return text.startsWith(search);
};

/**
 * Checks whether a text ends with a specific value.
 */
export const endsWithText = (
  text: string,
  search: string,
  ignoreCase = true,
): boolean => {
  if (ignoreCase) {
    return text.toLowerCase().endsWith(search.toLowerCase());
  }

  return text.endsWith(search);
};

/**
 * Counts the occurrences of a substring.
 */
export const countOccurrences = (
  text: string,
  search: string,
): number => {
  if (!search) return 0;

  return text.split(search).length - 1;
};

/**
 * Counts the words in a string.
 */
export const countWords = (value: string): number => {
  const normalized = normalizeWhitespace(value);

  if (!normalized) return 0;

  return normalized.split(' ').length;
};

/**
 * Checks whether two strings are equal.
 */
export const areStringsEqual = (
  first: string,
  second: string,
  ignoreCase = false,
): boolean => {
  if (ignoreCase) {
    return first.toLocaleLowerCase('es-MX') ===
      second.toLocaleLowerCase('es-MX');
  }

  return first === second;
};

// ============================================
// TEXT HIGHLIGHTING
// ============================================

/**
 * Finds the first matching position in a text.
 */
export const findTextMatch = (
  text: string,
  search: string,
): HighlightMatch | null => {
  if (!search) return null;

  const normalizedText = removeAccents(text).toLowerCase();
  const normalizedSearch = removeAccents(search).toLowerCase();

  const start = normalizedText.indexOf(normalizedSearch);

  if (start === -1) return null;

  return {
    start,
    end: start + search.length,
    text: text.slice(start, start + search.length),
  };
};

/**
 * Returns all matching positions in a text.
 */
export const findAllTextMatches = (
  text: string,
  search: string,
): HighlightMatch[] => {
  if (!search) return [];

  const normalizedText = removeAccents(text).toLowerCase();
  const normalizedSearch = removeAccents(search).toLowerCase();

  const matches: HighlightMatch[] = [];
  let position = 0;

  while (position < normalizedText.length) {
    const index = normalizedText.indexOf(normalizedSearch, position);

    if (index === -1) break;

    matches.push({
      start: index,
      end: index + search.length,
      text: text.slice(index, index + search.length),
    });

    position = index + Math.max(search.length, 1);
  }

  return matches;
};

// ============================================
// TEXT EXTRACTION
// ============================================

/**
 * Extracts the first sentence from a text.
 */
export const extractFirstSentence = (value: string): string => {
  if (!value) return '';

  const match = value.match(/^.*?[.!?](?=\s|$)/);

  return match ? match[0].trim() : value.trim();
};

/**
 * Extracts the first paragraph from a text.
 */
export const extractFirstParagraph = (value: string): string => {
  if (!value) return '';

  return value
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .find(Boolean) ?? '';
};

/**
 * Extracts hashtags from a string.
 */
export const extractHashtags = (value: string): string[] => {
  if (!value) return [];

  const matches = value.match(/#[\p{L}\p{N}_]+/gu);

  return matches
    ? [...new Set(matches.map((tag) => tag.slice(1)))]
    : [];
};

/**
 * Extracts mentions from a string.
 */
export const extractMentions = (value: string): string[] => {
  if (!value) return [];

  const matches = value.match(/@[\p{L}\p{N}_.-]+/gu);

  return matches
    ? [...new Set(matches.map((mention) => mention.slice(1)))]
    : [];
};

// ============================================
// STRING MANIPULATION
// ============================================

/**
 * Replaces all occurrences of a substring.
 */
export const replaceAllText = (
  value: string,
  search: string,
  replacement: string,
): string => {
  if (!search) return value;

  return value.replaceAll(search, replacement);
};

/**
 * Repeats a string a specified number of times.
 */
export const repeatString = (
  value: string,
  count: number,
): string => {
  if (!Number.isInteger(count) || count < 0) return '';

  return value.repeat(count);
};

/**
 * Pads a string on the left.
 */
export const padStart = (
  value: string,
  length: number,
  fill = '0',
): string => {
  return value.padStart(length, fill);
};

/**
 * Pads a string on the right.
 */
export const padEnd = (
  value: string,
  length: number,
  fill = ' ',
): string => {
  return value.padEnd(length, fill);
};

/**
 * Removes duplicate values from a string array.
 */
export const uniqueStrings = (values: string[]): string[] => {
  return [...new Set(values)];
};

/**
 * Sorts strings alphabetically using Spanish locale rules.
 */
export const sortStrings = (values: string[]): string[] => {
  return [...values].sort((a, b) =>
    a.localeCompare(b, 'es-MX', { sensitivity: 'base' }),
  );
};

// ============================================
// TEXT CASE CONVERSION
// ============================================

/**
 * Converts a string into camelCase.
 *
 * Example: "user profile name" -> "userProfileName"
 */
export const toCamelCase = (value: string): string => {
  if (!value) return '';

  const words = removeAccents(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[\s_-]+/)
    .filter(Boolean);

  return words
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    )
    .join('');
};

/**
 * Converts a string into PascalCase.
 *
 * Example: "user profile name" -> "UserProfileName"
 */
export const toPascalCase = (value: string): string => {
  const camelCase = toCamelCase(value);

  return capitalizeFirst(camelCase);
};

/**
 * Converts a string into kebab-case.
 *
 * Example: "userProfileName" -> "user-profile-name"
 */
export const toKebabCase = (value: string): string => {
  if (!value) return '';

  return removeAccents(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
};

/**
 * Converts a string into snake_case.
 *
 * Example: "userProfileName" -> "user_profile_name"
 */
export const toSnakeCase = (value: string): string => {
  return toKebabCase(value).replace(/-/g, '_');
};

// ============================================
// EXPORTS
// ============================================

export default {
  isNonEmptyString,
  trimString,
  normalizeWhitespace,
  toLowerCase,
  toUpperCase,
  capitalizeFirst,
  capitalizeWords,
  reverseString,
  removeAccents,
  slugify,
  slugToTitle,
  truncateText,
  truncateWords,
  stripHtml,
  cleanHtmlText,
  removeSpecialCharacters,
  removeWhitespace,
  removeLineBreaks,
  cleanText,
  containsText,
  startsWithText,
  endsWithText,
  countOccurrences,
  countWords,
  areStringsEqual,
  findTextMatch,
  findAllTextMatches,
  extractFirstSentence,
  extractFirstParagraph,
  extractHashtags,
  extractMentions,
  replaceAllText,
  repeatString,
  padStart,
  padEnd,
  uniqueStrings,
  sortStrings,
  toCamelCase,
  toPascalCase,
  toKebabCase,
  toSnakeCase,
};

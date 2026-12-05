
/**
 * DevBlog
 * Format Utilities
 *
 * Reusable formatting functions for numbers, strings,
 * percentages, currencies, file sizes and statistics.
 */

// ============================================
// TYPES
// ============================================

export interface NumberFormatOptions {
  decimals?: number;
  locale?: string;
  minimumDecimals?: number;
  maximumDecimals?: number;
}

export interface CurrencyFormatOptions {
  currency?: string;
  locale?: string;
  minimumDecimals?: number;
  maximumDecimals?: number;
}

export type FileSizeUnit = 'B' | 'KB' | 'MB' | 'GB' | 'TB';

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_LOCALE = 'es-MX';

const FILE_SIZE_UNITS: FileSizeUnit[] = [
  'B',
  'KB',
  'MB',
  'GB',
  'TB',
];

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Checks whether a value is a finite number.
 */
const isValidNumber = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value);
};

/**
 * Converts a number or numeric string into a number.
 */

/** 
const toNumber = (value: number | string): number | null => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : null;
};
**/
/**
 * Clamps a number between a minimum and maximum.
 */
const clamp = (
  value: number,
  minimum: number,
  maximum: number,
): number => {
  return Math.min(Math.max(value, minimum), maximum);
};

// ============================================
// NUMBER FORMATTING
// ============================================

/**
 * Formats a number using the Spanish (Mexico) locale.
 *
 * Example: 12500 -> 12,500
 */
export const formatNumber = (
  value: number,
  options: NumberFormatOptions = {},
): string => {
  if (!isValidNumber(value)) return '';

  const {
    decimals,
    locale = DEFAULT_LOCALE,
    minimumDecimals = decimals ?? 0,
    maximumDecimals = decimals ?? 2,
  } = options;

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: minimumDecimals,
    maximumFractionDigits: maximumDecimals,
  }).format(value);
};

/**
 * Formats an integer without decimal places.
 */
export const formatInteger = (
  value: number,
  locale = DEFAULT_LOCALE,
): string => {
  if (!isValidNumber(value)) return '';

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(Math.trunc(value));
};

/**
 * Formats a decimal number.
 */
export const formatDecimal = (
  value: number,
  decimals = 2,
  locale = DEFAULT_LOCALE,
): string => {
  if (!isValidNumber(value)) return '';

  const safeDecimals = Math.trunc(clamp(decimals, 0, 20));

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  }).format(value);
};

/**
 * Formats a number using compact notation.
 *
 * Example: 1500 -> 1.5 mil (locale-dependent)
 */
export const formatCompactNumber = (
  value: number,
  locale = DEFAULT_LOCALE,
): string => {
  if (!isValidNumber(value)) return '';

  return new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

/**
 * Formats a number with a plus sign when positive.
 *
 * Example: 25 -> +25
 */
export const formatSignedNumber = (
  value: number,
  options: NumberFormatOptions = {},
): string => {
  if (!isValidNumber(value)) return '';

  const formatted = formatNumber(Math.abs(value), options);

  if (value > 0) return `+${formatted}`;
  if (value < 0) return `-${formatted}`;

  return formatted;
};

// ============================================
// CURRENCY FORMATTING
// ============================================

/**
 * Formats a monetary value.
 *
 * Example: 1500 -> $1,500.00
 */
export const formatCurrency = (
  value: number,
  options: CurrencyFormatOptions = {},
): string => {
  if (!isValidNumber(value)) return '';

  const {
    currency = 'MXN',
    locale = DEFAULT_LOCALE,
    minimumDecimals = 2,
    maximumDecimals = 2,
  } = options;

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: minimumDecimals,
      maximumFractionDigits: maximumDecimals,
    }).format(value);
  } catch {
    return formatNumber(value, { locale, minimumDecimals, maximumDecimals });
  }
};

/**
 * Formats a monetary value without decimal places.
 */
export const formatCurrencyInteger = (
  value: number,
  currency = 'MXN',
  locale = DEFAULT_LOCALE,
): string => {
  return formatCurrency(value, {
    currency,
    locale,
    minimumDecimals: 0,
    maximumDecimals: 0,
  });
};

// ============================================
// PERCENTAGE FORMATTING
// ============================================

/**
 * Formats a value as a percentage.
 *
 * Example: 0.75 -> 75%
 */
export const formatPercentage = (
  value: number,
  decimals = 0,
  locale = DEFAULT_LOCALE,
): string => {
  if (!isValidNumber(value)) return '';

  const safeDecimals = Math.trunc(clamp(decimals, 0, 20));

  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  }).format(value);
};

/**
 * Formats a value that is already expressed as a percentage.
 *
 * Example: 75 -> 75%
 */
export const formatPercentageValue = (
  value: number,
  decimals = 0,
  locale = DEFAULT_LOCALE,
): string => {
  if (!isValidNumber(value)) return '';

  return `${formatDecimal(value, decimals, locale)}%`;
};

/**
 * Calculates the percentage represented by a part of a total.
 */
export const calculatePercentage = (
  part: number,
  total: number,
  decimals = 2,
): number => {
  if (!isValidNumber(part) || !isValidNumber(total) || total === 0) {
    return 0;
  }

  const result = (part / total) * 100;
  const factor = 10 ** clamp(Math.trunc(decimals), 0, 20);

  return Math.round(result * factor) / factor;
};

// ============================================
// FILE SIZE FORMATTING
// ============================================

/**
 * Formats a file size in bytes.
 *
 * Example: 1536000 -> 1.46 MB
 */
export const formatFileSize = (
  bytes: number,
  decimals = 2,
): string => {
  if (!isValidNumber(bytes) || bytes < 0) return '';

  if (bytes === 0) return '0 B';

  const safeDecimals = Math.trunc(clamp(decimals, 0, 20));

  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    FILE_SIZE_UNITS.length - 1,
  );

  const size = bytes / 1024 ** unitIndex;

  return `${formatDecimal(size, safeDecimals)} ${FILE_SIZE_UNITS[unitIndex]}`;
};

// ============================================
// STATISTICS FORMATTING
// ============================================

/**
 * Formats a counter with a suffix.
 *
 * Example: 120 -> 120+
 */
export const formatCounter = (
  value: number,
  suffix = '',
): string => {
  if (!isValidNumber(value)) return '';

  return `${formatInteger(value)}${suffix}`;
};

/**
 * Formats a statistic in compact notation.
 *
 * Example: 1200 -> 1.2 mil
 */
export const formatStatistic = (
  value: number,
  compact = true,
): string => {
  if (!isValidNumber(value)) return '';

  return compact
    ? formatCompactNumber(value)
    : formatInteger(value);
};

/**
 * Calculates the growth percentage between two values.
 */
export const calculateGrowth = (
  previous: number,
  current: number,
  decimals = 2,
): number => {
  if (
    !isValidNumber(previous) ||
    !isValidNumber(current) ||
    previous === 0
  ) {
    return 0;
  }

  const growth = ((current - previous) / Math.abs(previous)) * 100;
  const factor = 10 ** clamp(Math.trunc(decimals), 0, 20);

  return Math.round(growth * factor) / factor;
};

// ============================================
// TEXT AND LABEL FORMATTING
// ============================================

/**
 * Capitalizes the first character of a string.
 */
export const capitalize = (value: string): string => {
  if (!value) return '';

  return value.charAt(0).toLocaleUpperCase(DEFAULT_LOCALE) + value.slice(1);
};

/**
 * Converts a string into title case.
 */
export const toTitleCase = (value: string): string => {
  if (!value) return '';

  return value
    .toLocaleLowerCase(DEFAULT_LOCALE)
    .replace(/(^|\s)\S/g, (character) =>
      character.toLocaleUpperCase(DEFAULT_LOCALE),
    );
};

/**
 * Converts a value into a readable label.
 *
 * Example: full_stack_developer -> Full Stack Developer
 */
export const formatLabel = (value: string): string => {
  if (!value) return '';

  return toTitleCase(
    value
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
};

/**
 * Formats a duration in minutes.
 *
 * Example: 125 -> 2 h 5 min
 */
export const formatDuration = (minutes: number): string => {
  if (!isValidNumber(minutes) || minutes < 0) return '';

  const totalMinutes = Math.floor(minutes);
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  if (hours === 0) return `${remainingMinutes} min`;
  if (remainingMinutes === 0) return `${hours} h`;

  return `${hours} h ${remainingMinutes} min`;
};

// ============================================
// ORDINAL FORMATTING
// ============================================

/**
 * Formats an integer as an ordinal number.
 *
 * Example: 1 -> 1.º
 */
/**
 * Formats an integer as an ordinal number.
 *
 * Example: 1 -> 1.º
 */
export const formatOrdinal = (value: number): string => {
  if (!Number.isInteger(value)) return '';

  const suffix = Math.abs(value) === 1 ? 'er.' : 'º';

  return `${value}${suffix}`;
};

// ============================================
// ARRAY FORMATTING
// ============================================

/**
 * Joins an array into a readable list.
 *
 * Example: ['React', 'Node.js', 'Java'] -> React, Node.js y Java
 */
export const formatList = (
  values: string[],
  locale = DEFAULT_LOCALE,
): string => {
  if (!Array.isArray(values) || values.length === 0) return '';

  return new Intl.ListFormat(locale, {
    style: 'long',
    type: 'conjunction',
  }).format(values);
};

/**
 * Formats a list of technologies.
 *
 * Limits the visible items and reports the remaining count.
 *
 * Example: ['React', 'Node.js', 'Java'] with limit 2
 * -> React, Node.js +1
 */
export const formatLimitedList = (
  values: string[],
  limit = 3,
): string => {
  if (!Array.isArray(values) || values.length === 0) return '';

  const safeLimit = Math.max(0, Math.trunc(limit));
  const visible = values.slice(0, safeLimit);
  const remaining = values.length - visible.length;

  if (remaining <= 0) {
    return formatList(visible);
  }

  if (visible.length === 0) {
    return `+${remaining}`;
  }

  return `${visible.join(', ')} +${remaining}`;
};

// ============================================
// EXPORTS
// ============================================

export default {
  formatNumber,
  formatInteger,
  formatDecimal,
  formatCompactNumber,
  formatSignedNumber,
  formatCurrency,
  formatCurrencyInteger,
  formatPercentage,
  formatPercentageValue,
  calculatePercentage,
  formatFileSize,
  formatCounter,
  formatStatistic,
  calculateGrowth,
  capitalize,
  toTitleCase,
  formatLabel,
  formatDuration,
  formatOrdinal,
  formatList,
  formatLimitedList,
};

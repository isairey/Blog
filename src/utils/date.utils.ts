
/**
 * DevBlog
 * Date Utilities
 *
 * Reusable date formatting and manipulation functions.
 */

import { DATE_CONFIG } from './constants';

// ============================================
// TYPES
// ============================================

export type DateInput = Date | string | number;

export interface DateDifference {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Converts a date input into a valid Date object.
 */
const toDate = (value: DateInput): Date => {
  return value instanceof Date ? new Date(value.getTime()) : new Date(value);
};

/**
 * Checks whether a date is valid.
 */
const isValidDate = (date: Date): boolean => {
  return !Number.isNaN(date.getTime());
}

/**
 * Returns the start of a day.
 */
const startOfDay = (date: Date): Date => {
  const result = toDate(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

/**
 * Returns the end of a day.
 */
const endOfDay = (date: Date): Date => {
  const result = toDate(date);
  result.setHours(23, 59, 59, 999);
  return result;
};

// ============================================
// DATE VALIDATION
// ============================================

/**
 * Determines whether a value represents a valid date.
 */
export const isValidDateInput = (value: unknown): boolean => {
  if (
    typeof value !== 'string' &&
    typeof value !== 'number' &&
    !(value instanceof Date)
  ) {
    return false;
  }

  const date = toDate(value);

  return isValidDate(date);
};

/**
 * Determines whether a date is today.
 */
export const isToday = (value: DateInput): boolean => {
  if (!isValidDateInput(value)) return false;

  const date = toDate(value);
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
};

/**
 * Determines whether a date is in the past.
 */
export const isPastDate = (value: DateInput): boolean => {
  if (!isValidDateInput(value)) return false;

  return toDate(value).getTime() < Date.now();
};

/**
 * Determines whether a date is in the future.
 */
export const isFutureDate = (value: DateInput): boolean => {
  if (!isValidDateInput(value)) return false;

  return toDate(value).getTime() > Date.now();
};

/**
 * Determines whether two dates represent the same calendar day.
 */
export const isSameDay = (
  first: DateInput,
  second: DateInput,
): boolean => {
  if (!isValidDateInput(first) || !isValidDateInput(second)) {
    return false;
  }

  const dateA = toDate(first);
  const dateB = toDate(second);

  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
};

// ============================================
// DATE FORMATTING
// ============================================

/**
 * Formats a date using the default Spanish locale.
 *
 * Example: 4 de diciembre de 2026
 */
export const formatDate = (
  value: DateInput,
  options?: Intl.DateTimeFormatOptions,
): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    ...DATE_CONFIG.DATE_FORMAT,
    timeZone: DATE_CONFIG.TIMEZONE,
    ...options,
  }).format(toDate(value));
};

/**
 * Formats a date using a short format.
 *
 * Example: 04 dic 2026
 */
export const formatShortDate = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    ...DATE_CONFIG.SHORT_DATE_FORMAT,
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats a date with month and year.
 *
 * Example: diciembre de 2026
 */
export const formatMonthYear = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    month: 'long',
    year: 'numeric',
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats only the month.
 *
 * Example: diciembre
 */
export const formatMonth = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    month: 'long',
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats only the year.
 *
 * Example: 2026
 */
export const formatYear = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    year: 'numeric',
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats a date and time.
 *
 * Example: 4 dic 2026, 10:30 p. m.
 */
export const formatDateTime = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats only the time.
 *
 * Example: 10:30 p. m.
 */
export const formatTime = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  return new Intl.DateTimeFormat(DATE_CONFIG.LOCALE, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: DATE_CONFIG.TIMEZONE,
  }).format(toDate(value));
};

/**
 * Formats a date as ISO YYYY-MM-DD using local calendar fields.
 */
export const formatDateISO = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  const date = toDate(value);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// ============================================
// RELATIVE DATE FORMATTING
// ============================================

/**
 * Returns a human-readable relative date.
 *
 * Examples:
 * - hace 2 días
 * - dentro de 3 horas
 */
export const formatRelativeDate = (value: DateInput): string => {
  if (!isValidDateInput(value)) return '';

  const date = toDate(value);
  const difference = date.getTime() - Date.now();

  const seconds = Math.round(difference / 1000);
  const minutes = Math.round(seconds / 60);
  const hours = Math.round(minutes / 60);
  const days = Math.round(hours / 24);

  const formatter = new Intl.RelativeTimeFormat(DATE_CONFIG.LOCALE, {
    numeric: 'auto',
  });

  if (Math.abs(seconds) < 60) {
    return formatter.format(seconds, 'second');
  }

  if (Math.abs(minutes) < 60) {
    return formatter.format(minutes, 'minute');
  }

  if (Math.abs(hours) < 24) {
    return formatter.format(hours, 'hour');
  }

  if (Math.abs(days) < 30) {
    return formatter.format(days, 'day');
  }

  const months = Math.round(days / 30);

  if (Math.abs(months) < 12) {
    return formatter.format(months, 'month');
  }

  return formatter.format(Math.round(days / 365), 'year');
};

// ============================================
// DATE DIFFERENCES
// ============================================

/**
 * Calculates the difference in milliseconds between two dates.
 */
export const getDateDifferenceInMilliseconds = (
  start: DateInput,
  end: DateInput,
): number => {
  if (!isValidDateInput(start) || !isValidDateInput(end)) {
    return 0;
  }

  return Math.abs(toDate(end).getTime() - toDate(start).getTime());
};

/**
 * Calculates the difference in days between two dates.
 */
export const getDaysDifference = (
  start: DateInput,
  end: DateInput,
): number => {
  if (!isValidDateInput(start) || !isValidDateInput(end)) {
    return 0;
  }

  const startDate = startOfDay(toDate(start));
  const endDate = startOfDay(toDate(end));

  const difference = Math.abs(
    Date.UTC(
      endDate.getFullYear(),
      endDate.getMonth(),
      endDate.getDate(),
    ) -
      Date.UTC(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate(),
      ),
  );

  return Math.floor(difference / (1000 * 60 * 60 * 24));
};

/**
 * Calculates the difference in months between two dates.
 */
export const getMonthsDifference = (
  start: DateInput,
  end: DateInput,
): number => {
  if (!isValidDateInput(start) || !isValidDateInput(end)) {
    return 0;
  }

  const startDate = toDate(start);
  const endDate = toDate(end);

  const first = startDate.getTime() <= endDate.getTime()
    ? startDate
    : endDate;

  const last = startDate.getTime() <= endDate.getTime()
    ? endDate
    : startDate;

  let months =
    (last.getFullYear() - first.getFullYear()) * 12 +
    last.getMonth() -
    first.getMonth();

  if (last.getDate() < first.getDate()) {
    months--;
  }

  return Math.max(0, months);
};

/**
 * Calculates the difference in years between two dates.
 */
export const getYearsDifference = (
  start: DateInput,
  end: DateInput,
): number => {
  if (!isValidDateInput(start) || !isValidDateInput(end)) {
    return 0;
  }

  const first = toDate(start);
  const last = toDate(end);

  const earlier = first.getTime() <= last.getTime() ? first : last;
  const later = first.getTime() <= last.getTime() ? last : first;

  let years = later.getFullYear() - earlier.getFullYear();

  const anniversary = new Date(earlier);
  anniversary.setFullYear(earlier.getFullYear() + years);

  if (later.getTime() < anniversary.getTime()) {
    years--;
  }

  return Math.max(0, years);
};

/**
 * Returns a detailed date difference.
 */
export const getDateDifference = (
  start: DateInput,
  end: DateInput,
): DateDifference => {
  if (!isValidDateInput(start) || !isValidDateInput(end)) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
    };
  }

  const first = toDate(start);
  const last = toDate(end);

  const earlier = first.getTime() <= last.getTime() ? first : last;
  const later = first.getTime() <= last.getTime() ? last : first;

  let years = later.getFullYear() - earlier.getFullYear();

  const cursor = new Date(earlier);
  cursor.setFullYear(cursor.getFullYear() + years);

  if (cursor.getTime() > later.getTime()) {
    years--;
    cursor.setTime(earlier.getTime());
    cursor.setFullYear(cursor.getFullYear() + years);
  }

  let months =
    (later.getFullYear() - cursor.getFullYear()) * 12 +
    later.getMonth() -
    cursor.getMonth();

  const monthCursor = new Date(cursor);
  monthCursor.setMonth(monthCursor.getMonth() + months);

  if (monthCursor.getTime() > later.getTime()) {
    months--;
  }

  cursor.setMonth(cursor.getMonth() + months);

  const days = getDaysDifference(cursor, later);
  const totalDays = getDaysDifference(earlier, later);

  return {
    years,
    months,
    days,
    totalDays,
  };
};

// ============================================
// DATE RANGES
// ============================================

/**
 * Checks whether a date is within a date range.
 */
export const isDateBetween = (
  value: DateInput,
  start: DateInput,
  end: DateInput,
): boolean => {
  if (
    !isValidDateInput(value) ||
    !isValidDateInput(start) ||
    !isValidDateInput(end)
  ) {
    return false;
  }

  const date = toDate(value).getTime();
  const startDate = toDate(start).getTime();
  const endDate = toDate(end).getTime();

  return (
    date >= Math.min(startDate, endDate) &&
    date <= Math.max(startDate, endDate)
  );
};

/**
 * Returns the start of the current day.
 */
export const getStartOfDay = (value: DateInput = new Date()): Date => {
  return startOfDay(toDate(value));
};

/**
 * Returns the end of the current day.
 */
export const getEndOfDay = (value: DateInput = new Date()): Date => {
  return endOfDay(toDate(value));
};

/**
 * Returns the start of the current month.
 */
export const getStartOfMonth = (value: DateInput = new Date()): Date => {
  const date = toDate(value);
  date.setDate(1);
  date.setHours(0, 0, 0, 0);

  return date;
};

/**
 * Returns the end of the current month.
 */
export const getEndOfMonth = (value: DateInput = new Date()): Date => {
  const date = toDate(value);
  date.setMonth(date.getMonth() + 1, 0);
  date.setHours(23, 59, 59, 999);

  return date;
};

/**
 * Returns the start of the current year.
 */
export const getStartOfYear = (value: DateInput = new Date()): Date => {
  const date = toDate(value);
  date.setMonth(0, 1);
  date.setHours(0, 0, 0, 0);

  return date;
};

/**
 * Returns the end of the current year.
 */
export const getEndOfYear = (value: DateInput = new Date()): Date => {
  const date = toDate(value);
  date.setMonth(11, 31);
  date.setHours(23, 59, 59, 999);

  return date;
};

// ============================================
// DATE MANIPULATION
// ============================================

/**
 * Adds a number of days to a date.
 */
export const addDays = (
  value: DateInput,
  amount: number,
): Date | null => {
  if (!isValidDateInput(value) || !Number.isFinite(amount)) {
    return null;
  }

  const date = toDate(value);
  date.setDate(date.getDate() + amount);

  return date;
};

/**
 * Adds a number of months to a date.
 */
export const addMonths = (
  value: DateInput,
  amount: number,
): Date | null => {
  if (!isValidDateInput(value) || !Number.isFinite(amount)) {
    return null;
  }

  const date = toDate(value);
  const originalDay = date.getDate();

  date.setDate(1);
  date.setMonth(date.getMonth() + amount);

  const lastDayOfMonth = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0,
  ).getDate();

  date.setDate(Math.min(originalDay, lastDayOfMonth));

  return date;
};

/**
 * Adds a number of years to a date.
 */
export const addYears = (
  value: DateInput,
  amount: number,
): Date | null => {
  if (!isValidDateInput(value) || !Number.isFinite(amount)) {
    return null;
  }

  const date = toDate(value);
  const originalMonth = date.getMonth();
  const originalDay = date.getDate();

  date.setDate(1);
  date.setFullYear(date.getFullYear() + amount);
  date.setMonth(originalMonth);

  const lastDayOfMonth = new Date(
    date.getFullYear(),
    originalMonth + 1,
    0,
  ).getDate();

  date.setDate(Math.min(originalDay, lastDayOfMonth));

  return date;
};

// ============================================
// CURRENT DATE
// ============================================

/**
 * Returns the current date.
 */
export const getCurrentDate = (): Date => {
  return new Date();
};

/**
 * Returns the current timestamp.
 */
export const getCurrentTimestamp = (): number => {
  return Date.now();
};

/**
 * Returns the current year.
 */
export const getCurrentYear = (): number => {
  return new Date().getFullYear();
};

/**
 * Returns the current month (1-12).
 */
export const getCurrentMonth = (): number => {
  return new Date().getMonth() + 1;
};

/**
 * Returns the current day of the month.
 */
export const getCurrentDay = (): number => {
  return new Date().getDate();
};

// ============================================
// EXPORTS
// ============================================

export default {
  isValidDateInput,
  isToday,
  isPastDate,
  isFutureDate,
  isSameDay,
  formatDate,
  formatShortDate,
  formatMonthYear,
  formatMonth,
  formatYear,
  formatDateTime,
  formatTime,
  formatDateISO,
  formatRelativeDate,
  getDateDifferenceInMilliseconds,
  getDaysDifference,
  getMonthsDifference,
  getYearsDifference,
  getDateDifference,
  isDateBetween,
  getStartOfDay,
  getEndOfDay,
  getStartOfMonth,
  getEndOfMonth,
  getStartOfYear,
  getEndOfYear,
  addDays,
  addMonths,
  addYears,
  getCurrentDate,
  getCurrentTimestamp,
  getCurrentYear,
  getCurrentMonth,
  getCurrentDay,
};

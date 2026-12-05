
/**
 * DevBlog
 * Validation Utilities
 *
 * Reusable validation functions for forms, strings,
 * numbers, emails, URLs and application data.
 */

// ============================================
// TYPES
// ============================================

export interface ValidationResult {
  valid: boolean;
  message: string;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message?: string;
}

export interface FieldValidation {
  field: string;
  value: unknown;
  rules: ValidationRule[];
}

export interface FormValidationResult {
  valid: boolean;
  errors: Record<string, string[]>;
}

// ============================================
// CONSTANTS
// ============================================

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Este campo es obligatorio.',
  INVALID_EMAIL: 'Introduce un correo electrónico válido.',
  INVALID_URL: 'Introduce una URL válida.',
  INVALID_PHONE: 'Introduce un número de teléfono válido.',
  MIN_LENGTH: (length: number) =>
    `Debe contener al menos ${length} caracteres.`,
  MAX_LENGTH: (length: number) =>
    `No debe superar los ${length} caracteres.`,
  INVALID_NUMBER: 'Introduce un número válido.',
  MIN_VALUE: (value: number) =>
    `El valor debe ser igual o mayor que ${value}.`,
  MAX_VALUE: (value: number) =>
    `El valor debe ser igual o menor que ${value}.`,
  INVALID_FORMAT: 'El formato introducido no es válido.',
} as const;

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Checks whether a value is an empty field.
 */
const isEmptyValue = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;

  if (typeof value === 'string') {
    return value.trim().length === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  return false;
};

/**
 * Creates a validation result.
 */
const createResult = (
  valid: boolean,
  message = '',
): ValidationResult => ({
  valid,
  message,
});

// ============================================
// REQUIRED VALIDATION
// ============================================

/**
 * Checks whether a value is provided.
 */
export const isRequired = (value: unknown): boolean => {
  return !isEmptyValue(value);
};

/**
 * Validates a required field.
 */
export const validateRequired = (
  value: unknown,
  message = VALIDATION_MESSAGES.REQUIRED,
): ValidationResult => {
  const valid = isRequired(value);

  return createResult(valid, valid ? '' : message);
};

// ============================================
// STRING VALIDATION
// ============================================

/**
 * Checks whether a value is a string.
 */
export const isString = (value: unknown): value is string => {
  return typeof value === 'string';
};

/**
 * Validates a string's minimum length.
 */
export const validateMinLength = (
  value: string,
  minLength: number,
): ValidationResult => {
  const valid =
    Number.isInteger(minLength) &&
    minLength >= 0 &&
    value.length >= minLength;

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.MIN_LENGTH(minLength),
  );
};

/**
 * Validates a string's maximum length.
 */
export const validateMaxLength = (
  value: string,
  maxLength: number,
): ValidationResult => {
  const valid =
    Number.isInteger(maxLength) &&
    maxLength >= 0 &&
    value.length <= maxLength;

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.MAX_LENGTH(maxLength),
  );
};

/**
 * Checks whether a string contains only letters.
 */
export const isAlphabetic = (value: string): boolean => {
  return /^[\p{L}\s]+$/u.test(value);
};

/**
 * Checks whether a string contains only letters and numbers.
 */
export const isAlphanumeric = (value: string): boolean => {
  return /^[\p{L}\p{N}]+$/u.test(value);
};

/**
 * Checks whether a string contains only letters, numbers and spaces.
 */
export const isAlphanumericWithSpaces = (value: string): boolean => {
  return /^[\p{L}\p{N}\s]+$/u.test(value);
};

/**
 * Checks whether a string contains only digits.
 */
export const isNumericString = (value: string): boolean => {
  return /^\d+$/.test(value);
};

/**
 * Checks whether a string contains no whitespace.
 */
export const hasNoWhitespace = (value: string): boolean => {
  return !/\s/.test(value);
};

// ============================================
// EMAIL VALIDATION
// ============================================

/**
 * Checks whether an email address has a valid basic format.
 */
export const isValidEmail = (email: string): boolean => {
  if (!email || email.length > 254) return false;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Validates an email address.
 */
export const validateEmail = (
  email: string,
): ValidationResult => {
  const valid = isValidEmail(email);

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.INVALID_EMAIL,
  );
};

// ============================================
// URL VALIDATION
// ============================================

/**
 * Checks whether a URL is valid.
 */
export const isValidUrl = (value: string): boolean => {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      (url.protocol === 'http:' || url.protocol === 'https:') &&
      Boolean(url.hostname) &&
      url.hostname.includes('.')
    );
  } catch {
    return false;
  }
};

/**
 * Validates a URL.
 */
export const validateUrl = (value: string): ValidationResult => {
  const valid = isValidUrl(value);

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.INVALID_URL,
  );
};

/**
 * Checks whether a value is a valid HTTP or HTTPS URL.
 */
export const isHttpUrl = (value: string): boolean => {
  if (!value) return false;

  try {
    const url = new URL(value);

    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

// ============================================
// PHONE VALIDATION
// ============================================

/**
 * Checks whether a phone number contains a valid number of digits.
 *
 * Accepts common international formats.
 */
export const isValidPhone = (value: string): boolean => {
  if (!value) return false;

  const digits = value.replace(/\D/g, '');

  return digits.length >= 10 && digits.length <= 15;
};

/**
 * Validates a phone number.
 */
export const validatePhone = (
  value: string,
): ValidationResult => {
  const valid = isValidPhone(value);

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.INVALID_PHONE,
  );
};

// ============================================
// NUMBER VALIDATION
// ============================================

/**
 * Checks whether a value is a finite number.
 */
export const isValidNumber = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value);
};

/**
 * Checks whether a value is a positive number.
 */
export const isPositiveNumber = (value: number): boolean => {
  return isValidNumber(value) && value > 0;
};

/**
 * Checks whether a value is a non-negative number.
 */
export const isNonNegativeNumber = (value: number): boolean => {
  return isValidNumber(value) && value >= 0;
};

/**
 * Checks whether a value is an integer.
 */
export const isInteger = (value: number): boolean => {
  return Number.isInteger(value);
};

/**
 * Validates a minimum numeric value.
 */
export const validateMinValue = (
  value: number,
  minimum: number,
): ValidationResult => {
  const valid =
    isValidNumber(value) &&
    isValidNumber(minimum) &&
    value >= minimum;

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.MIN_VALUE(minimum),
  );
};

/**
 * Validates a maximum numeric value.
 */
export const validateMaxValue = (
  value: number,
  maximum: number,
): ValidationResult => {
  const valid =
    isValidNumber(value) &&
    isValidNumber(maximum) &&
    value <= maximum;

  return createResult(
    valid,
    valid ? '' : VALIDATION_MESSAGES.MAX_VALUE(maximum),
  );
};

/**
 * Checks whether a number is within a range.
 */
export const isNumberInRange = (
  value: number,
  minimum: number,
  maximum: number,
): boolean => {
  return (
    isValidNumber(value) &&
    isValidNumber(minimum) &&
    isValidNumber(maximum) &&
    minimum <= maximum &&
    value >= minimum &&
    value <= maximum
  );
};

// ============================================
// REGULAR EXPRESSION VALIDATION
// ============================================

/**
 * Checks whether a value matches a regular expression.
 */
export const matchesPattern = (
  value: string,
  pattern: RegExp,
): boolean => {
  if (!(pattern instanceof RegExp)) return false;

  // Avoid stateful results with global or sticky expressions.
  pattern.lastIndex = 0;

  const valid = pattern.test(value);

  pattern.lastIndex = 0;

  return valid;
};

/**
 * Validates a value against a regular expression.
 */
export const validatePattern = (
  value: string,
  pattern: RegExp,
  message = VALIDATION_MESSAGES.INVALID_FORMAT,
): ValidationResult => {
  const valid = matchesPattern(value, pattern);

  return createResult(valid, valid ? '' : message);
};

// ============================================
// PASSWORD VALIDATION
// ============================================

/**
 * Checks whether a password meets basic strength requirements.
 *
 * Requirements:
 * - At least 8 characters.
 * - At least one uppercase letter.
 * - At least one lowercase letter.
 * - At least one number.
 */
export const isStrongPassword = (password: string): boolean => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password)
  );
};

/**
 * Validates whether two passwords match.
 */
export const passwordsMatch = (
  password: string,
  confirmation: string,
): boolean => {
  return password === confirmation;
};

// ============================================
// DATE VALIDATION
// ============================================

/**
 * Checks whether a date value is valid.
 */
export const isValidDate = (value: unknown): boolean => {
  if (
    !(value instanceof Date) &&
    typeof value !== 'string' &&
    typeof value !== 'number'
  ) {
    return false;
  }

  const date = new Date(value);

  return !Number.isNaN(date.getTime());
};

/**
 * Checks whether a date is before another date.
 */
export const isDateBefore = (
  first: Date | string,
  second: Date | string,
): boolean => {
  const dateA = new Date(first);
  const dateB = new Date(second);

  if (
    Number.isNaN(dateA.getTime()) ||
    Number.isNaN(dateB.getTime())
  ) {
    return false;
  }

  return dateA.getTime() < dateB.getTime();
};

/**
 * Checks whether a date is after another date.
 */
export const isDateAfter = (
  first: Date | string,
  second: Date | string,
): boolean => {
  const dateA = new Date(first);
  const dateB = new Date(second);

  if (
    Number.isNaN(dateA.getTime()) ||
    Number.isNaN(dateB.getTime())
  ) {
    return false;
  }

  return dateA.getTime() > dateB.getTime();
};

// ============================================
// FORM VALIDATION
// ============================================

/**
 * Validates a field using a list of rules.
 */
export const validateField = (
  value: unknown,
  rules: ValidationRule[],
): string[] => {
  const errors: string[] = [];

  for (const rule of rules) {
    if (rule.required && isEmptyValue(value)) {
      errors.push(rule.message ?? VALIDATION_MESSAGES.REQUIRED);
      continue;
    }

    if (isEmptyValue(value)) continue;

    if (rule.minLength !== undefined) {
      if (
        typeof value !== 'string' ||
        value.length < rule.minLength
      ) {
        errors.push(
          rule.message ??
            VALIDATION_MESSAGES.MIN_LENGTH(rule.minLength),
        );
      }
    }

    if (rule.maxLength !== undefined) {
      if (
        typeof value !== 'string' ||
        value.length > rule.maxLength
      ) {
        errors.push(
          rule.message ??
            VALIDATION_MESSAGES.MAX_LENGTH(rule.maxLength),
        );
      }
    }

    if (rule.pattern !== undefined) {
      if (
        typeof value !== 'string' ||
        !matchesPattern(value, rule.pattern)
      ) {
        errors.push(
          rule.message ?? VALIDATION_MESSAGES.INVALID_FORMAT,
        );
      }
    }
  }

  return [...new Set(errors)];
};

/**
 * Validates multiple form fields.
 */
export const validateForm = (
  fields: FieldValidation[],
): FormValidationResult => {
  const errors: Record<string, string[]> = {};

  for (const field of fields) {
    const fieldErrors = validateField(field.value, field.rules);

    if (fieldErrors.length > 0) {
      errors[field.field] = fieldErrors;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

// ============================================
// SPECIAL VALIDATIONS
// ============================================

/**
 * Checks whether a string is a valid slug.
 */
export const isValidSlug = (value: string): boolean => {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
};

/**
 * Checks whether a string is a valid username.
 */
export const isValidUsername = (value: string): boolean => {
  return /^[a-zA-Z0-9_-]{3,30}$/.test(value);
};

/**
 * Checks whether a value is a valid hexadecimal color.
 */
export const isValidHexColor = (value: string): boolean => {
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value);
};

/**
 * Checks whether a value is a valid JSON string.
 */
export const isValidJSON = (value: string): boolean => {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
};

/**
 * Checks whether a value is a valid image URL or local image path.
 */
export const isValidImageSource = (value: string): boolean => {
  if (!value || value.trim() !== value) return false;

  const isLocalPath = /^\/(?!\/)[^\s?#]*\.(?:png|jpe?g|webp|gif|svg|avif)$/i.test(value);

  if (isLocalPath) return true;

  try {
    const url = new URL(value);

    return (
      (url.protocol === 'http:' || url.protocol === 'https:') &&
      /\.(?:png|jpe?g|webp|gif|svg|avif)$/i.test(url.pathname)
    );
  } catch {
    return false;
  }
};

// ============================================
// EXPORTS
// ============================================

export default {
  isRequired,
  validateRequired,
  isString,
  validateMinLength,
  validateMaxLength,
  isAlphabetic,
  isAlphanumeric,
  isAlphanumericWithSpaces,
  isNumericString,
  hasNoWhitespace,
  isValidEmail,
  validateEmail,
  isValidUrl,
  validateUrl,
  isHttpUrl,
  isValidPhone,
  validatePhone,
  isValidNumber,
  isPositiveNumber,
  isNonNegativeNumber,
  isInteger,
  validateMinValue,
  validateMaxValue,
  isNumberInRange,
  matchesPattern,
  validatePattern,
  isStrongPassword,
  passwordsMatch,
  isValidDate,
  isDateBefore,
  isDateAfter,
  validateField,
  validateForm,
  isValidSlug,
  isValidUsername,
  isValidHexColor,
  isValidJSON,
  isValidImageSource,
};

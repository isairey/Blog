
/**
 * DevBlog
 * URL Utilities
 *
 * Reusable functions for URL manipulation, validation,
 * query parameters, routes and external links.
 */

// ============================================
// TYPES
// ============================================

export interface QueryParams {
  [key: string]: string | number | boolean | null | undefined;
}

export interface URLParts {
  protocol: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
}

export interface BuildUrlOptions {
  baseUrl?: string;
  params?: QueryParams;
  hash?: string;
}

export type URLTarget = '_self' | '_blank' | '_parent' | '_top';

// ============================================
// CONSTANTS
// ============================================

const DEFAULT_PROTOCOL = 'https:';

const INTERNAL_PROTOCOLS = [
  'http:',
  'https:',
];

const EXTERNAL_PROTOCOLS = [
  'mailto:',
  'tel:',
];

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Creates a URL instance safely.
 */
const createURL = (
  value: string,
  base?: string,
): URL | null => {
  try {
    return base ? new URL(value, base) : new URL(value);
  } catch {
    return null;
  }
};

/**
 * Removes trailing slashes from a string.
 */
const removeTrailingSlashes = (value: string): string => {
  return value.replace(/\/+$/, '');
};

/**
 * Removes leading slashes from a string.
 */
const removeLeadingSlashes = (value: string): string => {
  return value.replace(/^\/+/, '');
};

// ============================================
// URL VALIDATION
// ============================================

/**
 * Checks whether a string is a valid absolute URL.
 */
export const isValidURL = (value: string): boolean => {
  if (!value) return false;

  const url = createURL(value);

  return url !== null && INTERNAL_PROTOCOLS.includes(url.protocol);
};

/**
 * Checks whether a URL uses HTTPS.
 */
export const isHTTPS = (value: string): boolean => {
  const url = createURL(value);

  return url?.protocol === 'https:';
};

/**
 * Checks whether a URL uses HTTP.
 */
export const isHTTP = (value: string): boolean => {
  const url = createURL(value);

  return url?.protocol === 'http:';
};

/**
 * Checks whether a URL uses a secure protocol.
 */
export const isSecureURL = (value: string): boolean => {
  return isHTTPS(value);
};

/**
 * Checks whether a URL is relative.
 */
export const isRelativeURL = (value: string): boolean => {
  if (!value) return false;

  return (
    !/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(value) &&
    !value.startsWith('//')
  );
};

/**
 * Checks whether a URL is absolute.
 */
export const isAbsoluteURL = (value: string): boolean => {
  if (!value) return false;

  return createURL(value) !== null;
};

/**
 * Checks whether a URL uses an allowed protocol.
 */
export const hasAllowedProtocol = (
  value: string,
  protocols: string[] = INTERNAL_PROTOCOLS,
): boolean => {
  const url = createURL(value);

  return url !== null && protocols.includes(url.protocol);
};

// ============================================
// URL PARSING
// ============================================

/**
 * Parses a URL and returns its main components.
 */
export const parseURL = (value: string): URLParts | null => {
  const url = createURL(value);

  if (!url) return null;

  return {
    protocol: url.protocol,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
  };
};

/**
 * Returns the hostname from a URL.
 */
export const getHostname = (value: string): string => {
  return createURL(value)?.hostname ?? '';
};

/**
 * Returns the domain from a URL.
 */
export const getDomain = (value: string): string => {
  const url = createURL(value);

  if (!url) return '';

  return url.hostname.replace(/^www\./i, '');
};

/**
 * Returns the protocol from a URL.
 */
export const getProtocol = (value: string): string => {
  return createURL(value)?.protocol ?? '';
};

/**
 * Returns the pathname from a URL.
 */
export const getPathname = (value: string): string => {
  return createURL(value)?.pathname ?? '';
};

/**
 * Returns the hash from a URL.
 */
export const getHash = (value: string): string => {
  return createURL(value)?.hash ?? '';
};

/**
 * Returns the query string from a URL.
 */
export const getQueryString = (value: string): string => {
  return createURL(value)?.search ?? '';
};

// ============================================
// URL MANIPULATION
// ============================================

/**
 * Joins URL paths without duplicate slashes.
 */
export const joinPaths = (...paths: string[]): string => {
  if (paths.length === 0) return '';

  const first = paths[0].replace(/\/+$/, '');

  const remaining = paths
    .slice(1)
    .map((path) => path.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean);

  return [first, ...remaining].filter(Boolean).join('/');
};

/**
 * Joins a base URL and a relative path.
 */
export const joinURL = (
  baseUrl: string,
  path: string,
): string => {
  return `${removeTrailingSlashes(baseUrl)}/${removeLeadingSlashes(path)}`;
};

/**
 * Removes query parameters and hash from a URL.
 */
export const removeQueryAndHash = (value: string): string => {
  const url = createURL(value);

  if (!url) return value.split(/[?#]/)[0];

  url.search = '';
  url.hash = '';

  return url.toString();
};

/**
 * Removes the trailing slash from a URL.
 */
export const normalizeURL = (value: string): string => {
  return removeTrailingSlashes(value.trim());
};

/**
 * Ensures that a URL has a protocol.
 */
export const ensureProtocol = (
  value: string,
  protocol = DEFAULT_PROTOCOL,
): string => {
  const trimmed = value.trim();

  if (!trimmed) return '';

  if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith('//')) {
    return `${protocol}${trimmed}`;
  }

  return `${protocol}//${trimmed}`;
};

/**
 * Encodes a URL component.
 */
export const encodeURLComponent = (value: string): string => {
  return encodeURIComponent(value);
};

/**
 * Decodes a URL component safely.
 */
export const decodeURLComponent = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

// ============================================
// QUERY PARAMETERS
// ============================================

/**
 * Gets a query parameter from a URL.
 */
export const getQueryParam = (
  value: string,
  key: string,
): string | null => {
  const url = createURL(value);

  return url?.searchParams.get(key) ?? null;
};

/**
 * Gets all query parameters from a URL.
 */
export const getAllQueryParams = (
  value: string,
): Record<string, string> => {
  const url = createURL(value);

  if (!url) return {};

  return Object.fromEntries(url.searchParams.entries());
};

/**
 * Checks whether a query parameter exists.
 */
export const hasQueryParam = (
  value: string,
  key: string,
): boolean => {
  const url = createURL(value);

  return url?.searchParams.has(key) ?? false;
};

/**
 * Adds or updates a query parameter.
 */
export const setQueryParam = (
  value: string,
  key: string,
  parameterValue: string | number | boolean,
): string => {
  const url = createURL(value);

  if (!url) return value;

  url.searchParams.set(key, String(parameterValue));

  return url.toString();
};

/**
 * Removes a query parameter.
 */
export const removeQueryParam = (
  value: string,
  key: string,
): string => {
  const url = createURL(value);

  if (!url) return value;

  url.searchParams.delete(key);

  return url.toString();
};

/**
 * Adds multiple query parameters.
 */
export const addQueryParams = (
  value: string,
  params: QueryParams,
): string => {
  const url = createURL(value);

  if (!url) return value;

  Object.entries(params).forEach(([key, parameterValue]) => {
    if (parameterValue === null || parameterValue === undefined) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, String(parameterValue));
    }
  });

  return url.toString();
};

/**
 * Builds a query string from an object.
 */
export const buildQueryString = (
  params: QueryParams,
): string => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      searchParams.set(key, String(value));
    }
  });

  return searchParams.toString();
};

/**
 * Removes all query parameters from a URL.
 */
export const clearQueryParams = (value: string): string => {
  const url = createURL(value);

  if (!url) return value;

  url.search = '';

  return url.toString();
};

// ============================================
// URL CONSTRUCTION
// ============================================

/**
 * Builds a URL using a base URL, query parameters and hash.
 */
export const buildURL = (
  path: string,
  options: BuildUrlOptions = {},
): string => {
  const {
    baseUrl,
    params = {},
    hash,
  } = options;

  const url = createURL(path, baseUrl);

  if (!url) return '';

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  if (hash) {
    url.hash = hash.startsWith('#') ? hash.slice(1) : hash;
  }

  return url.toString();
};

// ============================================
// INTERNAL AND EXTERNAL LINKS
// ============================================

/**
 * Checks whether a URL points to an external domain.
 */
export const isExternalURL = (
  value: string,
  currentDomain?: string,
): boolean => {
  const url = createURL(value);

  if (!url) return false;

  if (!INTERNAL_PROTOCOLS.includes(url.protocol)) {
    return false;
  }

  if (!currentDomain) return true;

  const current = createURL(
    ensureProtocol(currentDomain),
  );

  if (!current) return true;

  return url.hostname !== current.hostname;
};

/**
 * Checks whether a URL is an internal link.
 */
export const isInternalURL = (
  value: string,
  currentDomain?: string,
): boolean => {
  if (isRelativeURL(value)) return true;

  if (!isValidURL(value)) return false;

  return !isExternalURL(value, currentDomain);
};

/**
 * Checks whether a link uses mailto.
 */
export const isMailtoURL = (value: string): boolean => {
  return value.toLowerCase().startsWith('mailto:');
};

/**
 * Checks whether a link uses tel.
 */
export const isTelephoneURL = (value: string): boolean => {
  return value.toLowerCase().startsWith('tel:');
};

/**
 * Checks whether a URL is an external communication link.
 */
export const isCommunicationURL = (value: string): boolean => {
  return EXTERNAL_PROTOCOLS.some((protocol) =>
    value.toLowerCase().startsWith(protocol),
  );
};

/**
 * Returns a safe target for opening a link.
 */
export const getLinkTarget = (
  external: boolean,
): URLTarget => {
  return external ? '_blank' : '_self';
};

/**
 * Returns recommended rel attributes for a link target.
 */
export const getLinkRel = (
  target: URLTarget,
): string | undefined => {
  return target === '_blank' ? 'noopener noreferrer' : undefined;
};

// ============================================
// DOMAIN HELPERS
// ============================================

/**
 * Checks whether two URLs belong to the same hostname.
 */
export const isSameDomain = (
  first: string,
  second: string,
): boolean => {
  const urlA = createURL(first);
  const urlB = createURL(second);

  if (!urlA || !urlB) return false;

  return urlA.hostname === urlB.hostname;
};

/**
 * Extracts the top-level domain extension.
 *
 * Example: https://example.com -> com
 */
export const getTopLevelDomain = (value: string): string => {
  const hostname = getHostname(value);

  if (!hostname) return '';

  const parts = hostname.split('.');

  return parts.length > 1 ? parts[parts.length - 1] : '';
};

/**
 * Removes www from a hostname.
 */
export const removeWWW = (value: string): string => {
  const url = createURL(value);

  if (!url) return value.replace(/^www\./i, '');

  url.hostname = url.hostname.replace(/^www\./i, '');

  return url.toString();
};

// ============================================
// ANCHORS AND HASHES
// ============================================

/**
 * Extracts an anchor identifier from a URL.
 */
export const getAnchor = (value: string): string => {
  const url = createURL(value, 'https://devblog.local');

  if (!url) return '';

  return decodeURLComponent(url.hash.replace(/^#/, ''));
};

/**
 * Creates an anchor URL.
 */
export const createAnchor = (id: string): string => {
  if (!id) return '';

  return `#${encodeURIComponent(id)}`;
};

/**
 * Checks whether a URL contains an anchor.
 */
export const hasAnchor = (value: string): boolean => {
  return Boolean(getAnchor(value));
};

// ============================================
// SOCIAL LINKS
// ============================================

/**
 * Builds a GitHub profile URL.
 */
export const getGitHubURL = (username: string): string => {
  if (!username) return '';

  return `https://github.com/${encodeURIComponent(username)}`;
};

/**
 * Builds a LinkedIn profile URL.
 */
export const getLinkedInURL = (username: string): string => {
  if (!username) return '';

  return `https://www.linkedin.com/in/${encodeURIComponent(username)}`;
};

/**
 * Builds an email link.
 */
export const getMailtoURL = (
  email: string,
  subject?: string,
): string => {
  if (!email) return '';

  const params = subject
    ? `?subject=${encodeURIComponent(subject)}`
    : '';

  return `mailto:${email}${params}`;
};

/**
 * Builds a telephone link.
 */
export const getTelephoneURL = (phone: string): string => {
  if (!phone) return '';

  const normalizedPhone = phone.replace(/[^\d+]/g, '');

  return `tel:${normalizedPhone}`;
};

// ============================================
// EXPORTS
// ============================================

export default {
  isValidURL,
  isHTTPS,
  isHTTP,
  isSecureURL,
  isRelativeURL,
  isAbsoluteURL,
  hasAllowedProtocol,
  parseURL,
  getHostname,
  getDomain,
  getProtocol,
  getPathname,
  getHash,
  getQueryString,
  joinPaths,
  joinURL,
  removeQueryAndHash,
  normalizeURL,
  ensureProtocol,
  encodeURLComponent,
  decodeURLComponent,
  getQueryParam,
  getAllQueryParams,
  hasQueryParam,
  setQueryParam,
  removeQueryParam,
  addQueryParams,
  buildQueryString,
  clearQueryParams,
  buildURL,
  isExternalURL,
  isInternalURL,
  isMailtoURL,
  isTelephoneURL,
  isCommunicationURL,
  getLinkTarget,
  getLinkRel,
  isSameDomain,
  getTopLevelDomain,
  removeWWW,
  getAnchor,
  createAnchor,
  hasAnchor,
  getGitHubURL,
  getLinkedInURL,
  getMailtoURL,
  getTelephoneURL,
};

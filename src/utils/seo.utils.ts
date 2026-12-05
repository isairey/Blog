
/**
 * DevBlog - SEO Utilities
 *
 * Utilities for search engine optimization:
 * - SEO titles and descriptions
 * - Keywords and canonical URLs
 * - Open Graph metadata
 * - Twitter Cards
 * - Structured Data (JSON-LD)
 * - Article and project SEO
 * - Breadcrumbs
 * - SEO validation
 */

import type { Article } from '../types/article.types';
import type { Project } from '../types/project.types';

import { APP_CONFIG, PROFILE_CONFIG } from './constants';
import { stripHtml } from './string.utils';

// ============================================
// TYPES
// ============================================

export interface SEOConfig {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  image?: string;
  type?: string;
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  robots: string;
  author: string;
  language: string;
  openGraph: OpenGraphMetadata;
  twitter: TwitterMetadata;
}

export interface OpenGraphMetadata {
  title: string;
  description: string;
  type: string;
  url: string;
  image: string;
  siteName: string;
  locale: string;
}

export interface TwitterMetadata {
  card: 'summary' | 'summary_large_image';
  title: string;
  description: string;
  image: string;
  creator?: string;
}

export interface StructuredDataPerson {
  '@context': string;
  '@type': 'Person';
  name: string;
  url: string;
  image?: string;
  jobTitle?: string;
  sameAs?: string[];
}

export interface StructuredDataWebsite {
  '@context': string;
  '@type': 'WebSite';
  name: string;
  url: string;
  description: string;
  inLanguage: string;
  author: {
    '@type': 'Person';
    name: string;
    url: string;
  };
}

export interface StructuredDataArticle {
  '@context': string;
  '@type': 'BlogPosting';
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author: {
    '@type': 'Person';
    name: string;
    url?: string;
  };
  publisher: {
    '@type': 'Person';
    name: string;
  };
  mainEntityOfPage: {
    '@type': 'WebPage';
    '@id': string;
  };
  keywords?: string[];
}

export interface StructuredDataProject {
  '@context': string;
  '@type': 'SoftwareApplication';
  name: string;
  description: string;
  applicationCategory: string;
  operatingSystem: string;
  url?: string;
  image?: string;
  author: {
    '@type': 'Person';
    name: string;
  };
  keywords?: string[];
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface StructuredDataBreadcrumb {
  '@context': string;
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface SEOValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// ============================================
// DEFAULT CONFIGURATION
// ============================================

export const DEFAULT_SEO_CONFIG = {
  DEFAULT_TITLE: APP_CONFIG.title,
  DEFAULT_DESCRIPTION: APP_CONFIG.description,
  DEFAULT_IMAGE: PROFILE_CONFIG.avatar,
  DEFAULT_TYPE: 'website',
  DEFAULT_ROBOTS: 'index, follow',
  MAX_TITLE_LENGTH: 60,
  MIN_TITLE_LENGTH: 10,
  MAX_DESCRIPTION_LENGTH: 160,
  MIN_DESCRIPTION_LENGTH: 50,
  MAX_KEYWORDS: 10,
  DEFAULT_TWITTER_CARD: 'summary_large_image' as const,
} as const;

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Cleans text before using it in SEO metadata.
 */
const cleanSEOText = (value: string): string => {
  if (!value) return '';

  return stripHtml(value)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Truncates text without cutting words unnecessarily.
 * Does not depend on string.utils truncateText().
 */
const truncateSEOText = (
  value: string,
  maxLength: number,
): string => {
  const safeMaxLength = Math.max(4, Math.floor(maxLength));

  if (value.length <= safeMaxLength) {
    return value;
  }

  const contentLimit = safeMaxLength - 3;
  const truncated = value.slice(0, contentLimit + 1);
  const lastSpace = truncated.lastIndexOf(' ');

  const content =
    lastSpace > 0
      ? truncated.slice(0, lastSpace)
      : truncated.slice(0, contentLimit);

  return `${content.trimEnd()}...`;
};

/**
 * Converts a relative URL into an absolute URL.
 */
const resolveAbsoluteURL = (url?: string): string => {
  const fallback = APP_CONFIG.url;

  if (!url) {
    return fallback;
  }

  try {
    return new URL(url, fallback).toString();
  } catch {
    return fallback;
  }
};

/**
 * Normalizes and removes duplicate keywords.
 */
const normalizeKeywords = (
  keywords: string[] = [],
): string[] => {
  const uniqueKeywords = new Set<string>();

  keywords.forEach((keyword) => {
    const cleaned = cleanSEOText(keyword).toLowerCase();

    if (cleaned) {
      uniqueKeywords.add(cleaned);
    }
  });

  return Array.from(uniqueKeywords).slice(
    0,
    DEFAULT_SEO_CONFIG.MAX_KEYWORDS,
  );
};

// ============================================
// TITLE AND DESCRIPTION
// ============================================

/**
 * Generates an SEO-friendly page title.
 */
export const generateSEOTitle = (
  title?: string,
  includeSiteName = true,
): string => {
  const cleanedTitle = cleanSEOText(title ?? '');

  if (!cleanedTitle) {
    return DEFAULT_SEO_CONFIG.DEFAULT_TITLE;
  }

  const finalTitle = includeSiteName
    ? `${cleanedTitle} | ${APP_CONFIG.name}`
    : cleanedTitle;

  return truncateSEOText(
    finalTitle,
    DEFAULT_SEO_CONFIG.MAX_TITLE_LENGTH,
  );
};

/**
 * Generates an SEO-friendly description.
 */
export const generateSEODescription = (
  description: string,
  maxLength = DEFAULT_SEO_CONFIG.MAX_DESCRIPTION_LENGTH,
): string => {
  const cleaned = cleanSEOText(description);

  if (!cleaned) {
    return DEFAULT_SEO_CONFIG.DEFAULT_DESCRIPTION;
  }

  return truncateSEOText(cleaned, maxLength);
};

/**
 * Generates normalized SEO keywords.
 */
export const generateSEOKeywords = (
  keywords: string[] = [],
): string[] => {
  return normalizeKeywords(keywords);
};

/**
 * Generates a canonical URL.
 */
export const generateCanonicalURL = (
  path = '/',
): string => {
  return resolveAbsoluteURL(path);
};

// ============================================
// GENERAL SEO METADATA
// ============================================

/**
 * Generates complete SEO metadata for a page.
 */
export const generateSEOMetadata = (
  config: SEOConfig = {},
): SEOMetadata => {
  const title = generateSEOTitle(config.title);
  const description = generateSEODescription(
    config.description ?? DEFAULT_SEO_CONFIG.DEFAULT_DESCRIPTION,
  );

  const keywords = generateSEOKeywords(config.keywords);

  const canonicalUrl = generateCanonicalURL(
    config.canonicalUrl,
  );

  const image = resolveAbsoluteURL(
    config.image ?? DEFAULT_SEO_CONFIG.DEFAULT_IMAGE,
  );

  const robots = config.noIndex
    ? 'noindex, nofollow'
    : DEFAULT_SEO_CONFIG.DEFAULT_ROBOTS;

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    robots,
    author: config.author ?? PROFILE_CONFIG.name,
    language: APP_CONFIG.language,

    openGraph: {
      title,
      description,
      type: config.type ?? DEFAULT_SEO_CONFIG.DEFAULT_TYPE,
      url: canonicalUrl,
      image,
      siteName: APP_CONFIG.name,
      locale: APP_CONFIG.locale,
    },

    twitter: {
      card: DEFAULT_SEO_CONFIG.DEFAULT_TWITTER_CARD,
      title,
      description,
      image,
    },
  };
};

// ============================================
// ARTICLE SEO
// ============================================

/**
 * Generates SEO metadata for an article.
 */
export const generateArticleSEO = (
  article: Article,
): SEOMetadata => {
  const title =
    article.seo?.title || article.title;

  const description =
    article.seo?.description ||
    article.excerpt ||
    article.content.excerpt ||
    DEFAULT_SEO_CONFIG.DEFAULT_DESCRIPTION;

  const keywords = [
    ...(article.seo?.keywords ?? []),
    ...article.tags.map((tag) => tag.name),
    article.category.name,
  ];

  const image =
    article.seo?.ogImage ||
    article.coverImage?.src ||
    article.thumbnail ||
    DEFAULT_SEO_CONFIG.DEFAULT_IMAGE;

  const canonicalUrl =
    article.seo?.canonicalUrl ||
    `/blog/${article.slug}`;

  return generateSEOMetadata({
    title,
    description,
    keywords,
    canonicalUrl,
    image,
    type: 'article',
    author: article.author.name,
    noIndex:
      article.seo?.noIndex ??
      article.status !== 'published',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    section: article.category.name,
  });
};

/**
 * Generates Open Graph metadata for an article.
 */
export const generateArticleOpenGraph = (
  article: Article,
): OpenGraphMetadata => {
  const metadata = generateArticleSEO(article);

  return {
    ...metadata.openGraph,
    type: 'article',
  };
};

// ============================================
// PROJECT SEO
// ============================================

/**
 * Generates SEO metadata for a project.
 */
export const generateProjectSEO = (
  project: Project,
): SEOMetadata => {
  const title =
    project.seo?.title ||
    project.name;

  const description =
    project.seo?.description ||
    project.shortDescription ||
    project.description;

  const keywords = [
    ...(project.seo?.keywords ?? []),
    ...project.technologies.map(
      (technology) => technology.name,
    ),
    ...project.tags,
    project.type,
  ];

  const image =
    project.seo?.ogImage ||
    project.thumbnail.src ||
    DEFAULT_SEO_CONFIG.DEFAULT_IMAGE;

  return generateSEOMetadata({
    title,
    description,
    keywords,
    canonicalUrl: `/projects/${project.slug}`,
    image,
    type: 'website',
    noIndex: project.visibility !== 'public',
  });
};

/**
 * Generates Open Graph metadata for a project.
 */
export const generateProjectOpenGraph = (
  project: Project,
): OpenGraphMetadata => {
  const metadata = generateProjectSEO(project);

  return {
    ...metadata.openGraph,
    type: 'website',
  };
};

// ============================================
// OPEN GRAPH HELPERS
// ============================================

/**
 * Generates Open Graph metadata.
 */
export const generateOpenGraphMetadata = (
  config: SEOConfig = {},
): OpenGraphMetadata => {
  return generateSEOMetadata(config).openGraph;
};

/**
 * Generates Twitter Card metadata.
 */
export const generateTwitterMetadata = (
  config: SEOConfig = {},
): TwitterMetadata => {
  return generateSEOMetadata(config).twitter;
};

// ============================================
// STRUCTURED DATA - PERSON
// ============================================

/**
 * Generates Person structured data.
 */
export const generatePersonStructuredData =
  (): StructuredDataPerson => {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PROFILE_CONFIG.name,
      url: APP_CONFIG.url,
      image: resolveAbsoluteURL(PROFILE_CONFIG.avatar),
      jobTitle: PROFILE_CONFIG.title,
      sameAs: [
        PROFILE_CONFIG.social.github,
      ],
    };
  };

// ============================================
// STRUCTURED DATA - WEBSITE
// ============================================

/**
 * Generates WebSite structured data.
 */
export const generateWebsiteStructuredData =
  (): StructuredDataWebsite => {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: APP_CONFIG.name,
      url: APP_CONFIG.url,
      description: APP_CONFIG.description,
      inLanguage: APP_CONFIG.language,
      author: {
        '@type': 'Person',
        name: PROFILE_CONFIG.name,
        url: APP_CONFIG.url,
      },
    };
  };

// ============================================
// STRUCTURED DATA - ARTICLE
// ============================================

/**
 * Generates BlogPosting structured data.
 */
export const generateArticleStructuredData = (
  article: Article,
): StructuredDataArticle => {
  const description = generateSEODescription(
    article.seo?.description ||
    article.excerpt ||
    article.content.excerpt ||
    DEFAULT_SEO_CONFIG.DEFAULT_DESCRIPTION,
  );

  const image = article.coverImage?.src
    ? resolveAbsoluteURL(article.coverImage.src)
    : article.thumbnail
      ? resolveAbsoluteURL(article.thumbnail)
      : undefined;

  const articleUrl = resolveAbsoluteURL(
    `/blog/${article.slug}`,
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: generateSEOTitle(article.seo?.title || article.title, false),
    description,
    ...(image ? { image } : {}),
    ...(article.publishedAt
      ? { datePublished: article.publishedAt }
      : {}),
    ...(article.updatedAt
      ? { dateModified: article.updatedAt }
      : {}),

    author: {
      '@type': 'Person',
      name: article.author.name,
      ...(article.author.website
        ? { url: article.author.website }
        : {}),
    },

    publisher: {
      '@type': 'Person',
      name: PROFILE_CONFIG.name,
    },

    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },

    keywords: generateSEOKeywords([
      ...article.tags.map((tag) => tag.name),
      article.category.name,
      ...(article.seo?.keywords ?? []),
    ]),
  };
};

// ============================================
// STRUCTURED DATA - PROJECT
// ============================================

/**
 * Generates SoftwareApplication structured data.
 */
export const generateProjectStructuredData = (
  project: Project,
): StructuredDataProject => {
  const image = project.thumbnail.src
    ? resolveAbsoluteURL(project.thumbnail.src)
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: generateSEODescription(
      project.seo?.description ||
      project.shortDescription ||
      project.description,
    ),
    applicationCategory: project.type,
    operatingSystem: 'Web',

    ...(project.demo.url
      ? { url: project.demo.url }
      : {}),

    ...(image ? { image } : {}),

    author: {
      '@type': 'Person',
      name: PROFILE_CONFIG.name,
    },

    keywords: generateSEOKeywords([
      ...project.technologies.map(
        (technology) => technology.name,
      ),
      ...project.tags,
    ]),
  };
};

// ============================================
// STRUCTURED DATA - BREADCRUMBS
// ============================================

/**
 * Generates BreadcrumbList structured data.
 */
export const generateBreadcrumbStructuredData = (
  breadcrumbs: BreadcrumbItem[],
): StructuredDataBreadcrumb => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: breadcrumbs.map(
      (breadcrumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: breadcrumb.name,
        item: resolveAbsoluteURL(breadcrumb.url),
      }),
    ),
  };
};

// ============================================
// JSON-LD
// ============================================

/**
 * Serializes structured data into JSON-LD.
 */
export const serializeJSONLD = (
  data: object,
): string => {
  return JSON.stringify(data, null, 2)
    .replace(/</g, '\\u003c');
};

/**
 * Generates a JSON-LD script content for a page.
 */
export const generatePageJSONLD = (
  data: object[],
): string => {
  return JSON.stringify(data).replace(/</g, '\\u003c');
};

// ============================================
// SEO VALIDATION
// ============================================

/**
 * Validates an SEO title.
 */
export const validateSEOTitle = (
  title: string,
): SEOValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const cleaned = cleanSEOText(title);

  if (!cleaned) {
    errors.push('El título SEO es obligatorio.');
  } else if (
    cleaned.length < DEFAULT_SEO_CONFIG.MIN_TITLE_LENGTH
  ) {
    warnings.push('El título SEO es demasiado corto.');
  }

  if (
    cleaned.length > DEFAULT_SEO_CONFIG.MAX_TITLE_LENGTH
  ) {
    warnings.push('El título SEO supera los 60 caracteres.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Validates an SEO description.
 */
export const validateSEODescription = (
  description: string,
): SEOValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const cleaned = cleanSEOText(description);

  if (!cleaned) {
    errors.push('La descripción SEO es obligatoria.');
  } else if (
    cleaned.length < DEFAULT_SEO_CONFIG.MIN_DESCRIPTION_LENGTH
  ) {
    warnings.push('La descripción SEO es demasiado corta.');
  }

  if (
    cleaned.length > DEFAULT_SEO_CONFIG.MAX_DESCRIPTION_LENGTH
  ) {
    warnings.push('La descripción SEO supera los 160 caracteres.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Validates a complete SEO configuration.
 */
export const validateSEOConfig = (
  config: SEOConfig,
): SEOValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const titleResult = validateSEOTitle(
    config.title ?? '',
  );

  const descriptionResult = validateSEODescription(
    config.description ?? '',
  );

  errors.push(...titleResult.errors);
  warnings.push(...titleResult.warnings);

  errors.push(...descriptionResult.errors);
  warnings.push(...descriptionResult.warnings);

  if (
    config.canonicalUrl &&
    !/^https?:\/\//i.test(config.canonicalUrl)
  ) {
    warnings.push(
      'La URL canónica debería ser una dirección HTTP o HTTPS absoluta.',
    );
  }

  if (!config.image) {
    warnings.push(
      'No se ha especificado una imagen Open Graph.',
    );
  }

  if (
    config.keywords &&
    config.keywords.length > DEFAULT_SEO_CONFIG.MAX_KEYWORDS
  ) {
    warnings.push(
      `Se recomienda utilizar un máximo de ${DEFAULT_SEO_CONFIG.MAX_KEYWORDS} palabras clave.`,
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

// ============================================
// DEFAULT EXPORT
// ============================================

const seoUtils = {
  DEFAULT_SEO_CONFIG,

  generateSEOTitle,
  generateSEODescription,
  generateSEOKeywords,
  generateCanonicalURL,
  generateSEOMetadata,

  generateArticleSEO,
  generateArticleOpenGraph,

  generateProjectSEO,
  generateProjectOpenGraph,

  generateOpenGraphMetadata,
  generateTwitterMetadata,

  generatePersonStructuredData,
  generateWebsiteStructuredData,
  generateArticleStructuredData,
  generateProjectStructuredData,
  generateBreadcrumbStructuredData,

  serializeJSONLD,
  generatePageJSONLD,

  validateSEOTitle,
  validateSEODescription,
  validateSEOConfig,
};

export default seoUtils;

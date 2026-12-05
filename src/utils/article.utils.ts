
/**
 * DevBlog
 * Article Utilities
 *
 * Search, filter, sort, paginate and process articles.
 */

import {
  ArticleStatus,
  type Article,
  type ArticleFilters,
  type ArticlePagination,
  type ArticlePreview,
  type ArticleResponse,
  type ArticleSortBy,
  type ArticleContent,
} from '../types/article.types';

import {
  countArticleWords,
  getArticleReadingTime,
} from './reading-time.utils';

import { containsText } from './string.utils';

import {
  PAGINATION_CONFIG,
  CONTENT_CONFIG,
  DEFAULTS,
} from './constants';

// ============================================
// TYPES
// ============================================

export interface ArticleSearchOptions {
  searchInContent?: boolean;
  searchInTags?: boolean;
  searchInCategory?: boolean;
  searchInAuthor?: boolean;
}

export interface ArticleStatistics {
  total: number;
  published: number;
  drafts: number;
  archived: number;
  featured: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  totalWords: number;
  averageReadingTime: number;
}

export interface ArticleGrouping {
  category: string;
  categoryName: string;
  articles: Article[];
  count: number;
}

// ============================================
// INTERNAL HELPERS
// ============================================

const normalizeSearchValue = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
};

const matchesSearchField = (
  value: string | undefined,
  query: string,
): boolean => {
  if (!value) return false;

  return containsText(value, query);
};

const getArticleTimestamp = (
  article: Article,
): number => {
  const date = article.publishedAt || article.createdAt;
  const timestamp = new Date(date).getTime();

  return Number.isFinite(timestamp) ? timestamp : 0;
};

const compareStrings = (
  first: string,
  second: string,
): number => {
  return first.localeCompare(second, 'es', {
    sensitivity: 'base',
    numeric: true,
  });
};

// ============================================
// ARTICLE VALIDATION
// ============================================

/**
 * Checks whether an object has the basic structure of an article.
 */
export const isValidArticle = (
  article: unknown,
): article is Article => {
  if (!article || typeof article !== 'object') {
    return false;
  }

  const candidate = article as Article;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.title === 'string' &&
    candidate.title.length > 0 &&
    typeof candidate.slug === 'string' &&
    typeof candidate.excerpt === 'string' &&
    typeof candidate.content === 'object' &&
    candidate.content !== null &&
    typeof candidate.content.body === 'string' &&
    typeof candidate.content.format === 'string' &&
    typeof candidate.author === 'object' &&
    candidate.author !== null &&
    typeof candidate.author.name === 'string' &&
    typeof candidate.category === 'object' &&
    candidate.category !== null &&
    typeof candidate.category.name === 'string' &&
    Array.isArray(candidate.tags) &&
    typeof candidate.featured === 'boolean' &&
    typeof candidate.readingTime === 'number' &&
    typeof candidate.stats === 'object' &&
    candidate.stats !== null
  );
};

export const isPublishedArticle = (
  article: Article,
): boolean => {
  return article.status === ArticleStatus.PUBLISHED;
};

export const isDraftArticle = (
  article: Article,
): boolean => {
  return article.status === ArticleStatus.DRAFT;
};

export const isArchivedArticle = (
  article: Article,
): boolean => {
  return article.status === ArticleStatus.ARCHIVED;
};

export const isFeaturedArticle = (
  article: Article,
): boolean => {
  return article.featured && isPublishedArticle(article);
};

export const isPinnedArticle = (
  article: Article,
): boolean => {
  return article.pinned === true && isPublishedArticle(article);
};

// ============================================
// ARTICLE SEARCH
// ============================================

export const searchArticles = (
  articles: Article[],
  query: string,
  options: ArticleSearchOptions = {},
): Article[] => {
  const normalizedQuery = normalizeSearchValue(query);

  if (!normalizedQuery) {
    return [...articles];
  }

  const {
    searchInContent = false,
    searchInTags = true,
    searchInCategory = true,
    searchInAuthor = true,
  } = options;

  return articles.filter((article) => {
    const matchesTitle = matchesSearchField(
      article.title,
      normalizedQuery,
    );

    const matchesExcerpt = matchesSearchField(
      article.excerpt,
      normalizedQuery,
    );

    const matchesSlug = matchesSearchField(
      article.slug,
      normalizedQuery,
    );

    const matchesContent = searchInContent &&
      matchesSearchField(
        article.content.body,
        normalizedQuery,
      );

    const matchesTags = searchInTags &&
      article.tags.some((tag) =>
        matchesSearchField(tag.name, normalizedQuery) ||
        matchesSearchField(tag.slug, normalizedQuery),
      );

    const matchesCategory = searchInCategory &&
      (
        matchesSearchField(
          article.category.name,
          normalizedQuery,
        ) ||
        matchesSearchField(
          article.category.slug,
          normalizedQuery,
        )
      );

    const matchesAuthor = searchInAuthor &&
      (
        matchesSearchField(
          article.author.name,
          normalizedQuery,
        ) ||
        matchesSearchField(
          article.author.username,
          normalizedQuery,
        )
      );

    return (
      matchesTitle ||
      matchesExcerpt ||
      matchesSlug ||
      matchesContent ||
      matchesTags ||
      matchesCategory ||
      matchesAuthor
    );
  });
};

export const getArticleById = (
  articles: Article[],
  id: string,
): Article | undefined => {
  return articles.find((article) => article.id === id);
};

export const getArticleBySlug = (
  articles: Article[],
  slug: string,
): Article | undefined => {
  return articles.find((article) => article.slug === slug);
};

export const getArticlesByTag = (
  articles: Article[],
  tag: string,
): Article[] => {
  const normalizedTag = normalizeSearchValue(tag);

  return articles.filter((article) =>
    article.tags.some(
      (item) =>
        normalizeSearchValue(item.name) === normalizedTag ||
        normalizeSearchValue(item.slug) === normalizedTag ||
        item.id === tag,
    ),
  );
};

export const getArticlesByCategory = (
  articles: Article[],
  category: string,
): Article[] => {
  const normalizedCategory = normalizeSearchValue(category);

  return articles.filter(
    (article) =>
      normalizeSearchValue(article.category.name) === normalizedCategory ||
      normalizeSearchValue(article.category.slug) === normalizedCategory ||
      article.category.id === category,
  );
};

export const getArticlesByAuthor = (
  articles: Article[],
  author: string,
): Article[] => {
  const normalizedAuthor = normalizeSearchValue(author);

  return articles.filter(
    (article) =>
      normalizeSearchValue(article.author.name) === normalizedAuthor ||
      normalizeSearchValue(article.author.username ?? '') === normalizedAuthor ||
      article.author.id === author,
  );
};

// ============================================
// ARTICLE FILTERING
// ============================================

export const filterArticlesByStatus = (
  articles: Article[],
  status: ArticleStatus,
): Article[] => {
  return articles.filter((article) => article.status === status);
};

export const getPublishedArticles = (
  articles: Article[],
): Article[] => {
  return articles.filter(isPublishedArticle);
};

export const getDraftArticles = (
  articles: Article[],
): Article[] => {
  return articles.filter(isDraftArticle);
};

export const getArchivedArticles = (
  articles: Article[],
): Article[] => {
  return articles.filter(isArchivedArticle);
};

export const getFeaturedArticles = (
  articles: Article[],
  limit: number = CONTENT_CONFIG.MAX_FEATURED_PROJECTS,
): Article[] => {
  return articles
    .filter(isFeaturedArticle)
    .slice(0, Math.max(0, limit));
};

export const getPinnedArticles = (
  articles: Article[],
): Article[] => {
  return articles.filter(isPinnedArticle);
};

/**
 * Applies the filters defined in ArticleFilters.
 */
export const filterArticles = (
  articles: Article[],
  filters: ArticleFilters = {},
): Article[] => {
  return articles.filter((article) => {
    if (
      filters.status &&
      article.status !== filters.status
    ) {
      return false;
    }

    if (
      filters.category &&
      article.category.slug !== filters.category &&
      article.category.id !== filters.category
    ) {
      return false;
    }

    if (filters.tag) {
      const hasTag = article.tags.some(
        (tag) =>
          tag.slug === filters.tag ||
          tag.id === filters.tag ||
          tag.name === filters.tag,
      );

      if (!hasTag) return false;
    }

    if (filters.author) {
      const matchesAuthor =
        article.author.id === filters.author ||
        article.author.username === filters.author ||
        article.author.name === filters.author;

      if (!matchesAuthor) return false;
    }

    if (
      filters.featured !== undefined &&
      article.featured !== filters.featured
    ) {
      return false;
    }

    if (
      filters.language &&
      article.language !== filters.language
    ) {
      return false;
    }

    if (filters.search) {
      const matches = searchArticles(
        [article],
        filters.search,
      );

      if (matches.length === 0) return false;
    }

    return true;
  });
};

// ============================================
// ARTICLE SORTING
// ============================================

export const sortArticles = (
  articles: Article[],
  sortBy: ArticleSortBy = 'newest',
): Article[] => {
  const result = [...articles];

  switch (sortBy) {
    case 'newest':
      return result.sort(
        (a, b) => getArticleTimestamp(b) - getArticleTimestamp(a),
      );

    case 'oldest':
      return result.sort(
        (a, b) => getArticleTimestamp(a) - getArticleTimestamp(b),
      );

    case 'most_viewed':
      return result.sort(
        (a, b) => b.stats.views - a.stats.views,
      );

    case 'most_liked':
      return result.sort(
        (a, b) => b.stats.likes - a.stats.likes,
      );

    case 'title_asc':
      return result.sort(
        (a, b) => compareStrings(a.title, b.title),
      );

    case 'title_desc':
      return result.sort(
        (a, b) => compareStrings(b.title, a.title),
      );

    default:
      return result;
  }
};

// ============================================
// ARTICLE PAGINATION
// ============================================

export const getArticlePagination = (
  total: number,
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE,
): ArticlePagination => {
  const safeTotal = Math.max(0, Math.floor(total));

  const safeLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;

  const totalPages = Math.ceil(safeTotal / safeLimit);

  const safePage = Number.isFinite(page)
    ? Math.min(
        Math.max(1, Math.floor(page)),
        Math.max(1, totalPages),
      )
    : PAGINATION_CONFIG.DEFAULT_PAGE;

  return {
    page: safePage,
    limit: safeLimit,
    total: safeTotal,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };
};

export const paginateArticles = (
  articles: Article[],
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE,
): Article[] => {
  const pagination = getArticlePagination(
    articles.length,
    page,
    limit,
  );

  const startIndex =
    (pagination.page - 1) * pagination.limit;

  return articles.slice(
    startIndex,
    startIndex + pagination.limit,
  );
};

/**
 * Filters, sorts and paginates articles.
 */
export const getArticlesPage = (
  articles: Article[],
  filters: ArticleFilters = {},
  sortBy: ArticleSortBy = 'newest',
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE,
): ArticleResponse => {
  const filtered = filterArticles(articles, filters);

  const sorted = sortArticles(filtered, sortBy);

  const pagination = getArticlePagination(
    sorted.length,
    page,
    limit,
  );

  const data = paginateArticles(
    sorted,
    pagination.page,
    pagination.limit,
  );

  return {
    data,
    pagination,
    total: filtered.length,
  };
};

// ============================================
// ARTICLE PREVIEWS
// ============================================

export const createArticlePreview = (
  article: Article,
): ArticlePreview => {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    thumbnail: article.thumbnail,
    coverImage: article.coverImage,
    category: article.category,
    tags: article.tags,
    publishedAt: article.publishedAt,
    readingTime: article.readingTime,
    featured: article.featured,
  };
};

export const createArticlePreviews = (
  articles: Article[],
): ArticlePreview[] => {
  return articles.map(createArticlePreview);
};

// ============================================
// RELATED ARTICLES
// ============================================

export const getRelatedArticles = (
  articles: Article[],
  currentArticle: Article,
  limit = 3,
): Article[] => {
  const currentTagIds = new Set(
    currentArticle.tags.map((tag) => tag.id),
  );

  const relatedIds = new Set(
    currentArticle.relatedArticles ?? [],
  );

  return articles
    .filter(
      (article) =>
        article.id !== currentArticle.id &&
        isPublishedArticle(article),
    )
    .map((article) => {
      let score = 0;

      if (article.category.id === currentArticle.category.id) {
        score += 3;
      }

      if (
        article.tags.some((tag) => currentTagIds.has(tag.id))
      ) {
        score += 2;
      }

      if (relatedIds.has(article.id)) {
        score += 5;
      }

      return { article, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(0, limit))
    .map((item) => item.article);
};

// ============================================
// ARTICLE GROUPING
// ============================================

export const groupArticlesByCategory = (
  articles: Article[],
): ArticleGrouping[] => {
  const groups = new Map<string, ArticleGrouping>();

  articles.forEach((article) => {
    const categoryId = article.category.id;

    const existing = groups.get(categoryId);

    if (existing) {
      existing.articles.push(article);
      existing.count += 1;
    } else {
      groups.set(categoryId, {
        category: article.category.slug,
        categoryName: article.category.name,
        articles: [article],
        count: 1,
      });
    }
  });

  return Array.from(groups.values());
};

export const groupArticlesByYear = (
  articles: Article[],
): Record<string, Article[]> => {
  return articles.reduce<Record<string, Article[]>>(
    (groups, article) => {
      const timestamp = getArticleTimestamp(article);

      if (!timestamp) return groups;

      const year = new Date(timestamp)
        .getFullYear()
        .toString();

      if (!groups[year]) {
        groups[year] = [];
      }

      groups[year].push(article);

      return groups;
    },
    {},
  );
};

// ============================================
// ARTICLE STATISTICS
// ============================================

export const getArticleStatistics = (
  articles: Article[],
): ArticleStatistics => {
  const total = articles.length;

  const published = articles.filter(isPublishedArticle).length;
  const drafts = articles.filter(isDraftArticle).length;
  const archived = articles.filter(isArchivedArticle).length;
  const featured = articles.filter(isFeaturedArticle).length;

  const totalViews = articles.reduce(
    (sum, article) => sum + article.stats.views,
    0,
  );

  const totalLikes = articles.reduce(
    (sum, article) => sum + article.stats.likes,
    0,
  );

  const totalComments = articles.reduce(
    (sum, article) => sum + article.stats.comments,
    0,
  );

  const totalWords = articles.reduce(
    (sum, article) =>
      sum + countArticleWords(article.content),
    0,
  );

  const totalReadingTime = articles.reduce(
    (sum, article) => sum + article.readingTime,
    0,
  );

  return {
    total,
    published,
    drafts,
    archived,
    featured,
    totalViews,
    totalLikes,
    totalComments,
    totalWords,
    averageReadingTime:
      total > 0
        ? Math.round(totalReadingTime / total)
        : 0,
  };
};

export const recalculateArticleReadingTime = (
  content: ArticleContent,
): number => {
  return getArticleReadingTime(content);
};

// ============================================
// ARTICLE CONTENT HELPERS
// ============================================

export const getArticleImage = (
  article: Article,
): string => {
  return (
    article.coverImage?.src ||
    article.thumbnail ||
    DEFAULTS.ARTICLE_IMAGE
  );
};

export const getArticleImageAlt = (
  article: Article,
): string => {
  return article.coverImage?.alt || article.title;
};

export const getArticleDescription = (
  article: Article,
): string => {
  return (
    article.seo?.description ||
    article.excerpt ||
    article.title
  );
};

export const getArticleCanonicalURL = (
  article: Article,
  baseURL: string,
): string => {
  const canonicalURL = article.seo?.canonicalUrl;

  if (canonicalURL) {
    return canonicalURL;
  }

  const normalizedBaseURL = baseURL.replace(/\/+$/, '');

  return `${normalizedBaseURL}/blog/${encodeURIComponent(article.slug)}`;
};

export const getArticleReadingTimeLabel = (
  article: Article,
): string => {
  const readingTime = article.readingTime;

  if (!Number.isFinite(readingTime) || readingTime < 0) {
    return '';
  }

  return readingTime === 1
    ? '1 min de lectura'
    : `${readingTime} min de lectura`;
};

export const getArticleWordCount = (
  article: Article,
): number => {
  return countArticleWords(article.content);
};

export const hasArticleCoverImage = (
  article: Article,
): boolean => {
  return Boolean(
    article.coverImage?.src ||
    article.thumbnail,
  );
};

export const hasArticleTags = (
  article: Article,
): boolean => {
  return article.tags.length > 0;
};

export const hasRelatedArticles = (
  article: Article,
): boolean => {
  return Boolean(article.relatedArticles?.length);
};

// ============================================
// EXPORTS
// ============================================

export default {
  isValidArticle,
  isPublishedArticle,
  isDraftArticle,
  isArchivedArticle,
  isFeaturedArticle,
  isPinnedArticle,

  searchArticles,
  getArticleById,
  getArticleBySlug,
  getArticlesByTag,
  getArticlesByCategory,
  getArticlesByAuthor,

  filterArticlesByStatus,
  getPublishedArticles,
  getDraftArticles,
  getArchivedArticles,
  getFeaturedArticles,
  getPinnedArticles,
  filterArticles,

  sortArticles,

  getArticlePagination,
  paginateArticles,
  getArticlesPage,

  createArticlePreview,
  createArticlePreviews,

  getRelatedArticles,

  groupArticlesByCategory,
  groupArticlesByYear,

  getArticleStatistics,
  recalculateArticleReadingTime,

  getArticleImage,
  getArticleImageAlt,
  getArticleDescription,
  getArticleCanonicalURL,
  getArticleReadingTimeLabel,
  getArticleWordCount,
  hasArticleCoverImage,
  hasArticleTags,
  hasRelatedArticles,
};

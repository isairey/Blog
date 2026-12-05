
/**
 * DevSnow - Article Types
 *
 * Defines the data structures used by the blog system.
 *
 * @module types/article
 * @author Isai Reyes
 */

/* ============================================
   ARTICLE ENUMS
============================================ */

/**
 * Publication status of an article.
 */
/**
 * Article publication status.
 */
export const ArticleStatus = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const;

export type ArticleStatus =
  (typeof ArticleStatus)[keyof typeof ArticleStatus];

/**
 * Available article content formats.
 */
export const ArticleFormat = {
  MARKDOWN: 'markdown',
  HTML: 'html',
  MDX: 'mdx',
} as const;

export type ArticleFormat =
  (typeof ArticleFormat)[keyof typeof ArticleFormat];

/* ============================================
   ARTICLE AUTHOR
============================================ */

export interface ArticleAuthor {
  id: string;
  name: string;
  username?: string;
  avatar?: string;
  bio?: string;
  role?: string;
  website?: string;
  github?: string;
}

/* ============================================
   ARTICLE CATEGORY
============================================ */

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  icon?: string;
}

/* ============================================
   ARTICLE TAG
============================================ */

export interface ArticleTag {
  id: string;
  name: string;
  slug: string;
}

/* ============================================
   ARTICLE IMAGE
============================================ */

export interface ArticleImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

/* ============================================
   ARTICLE SEO
============================================ */

export interface ArticleSEO {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
}

/* ============================================
   ARTICLE CONTENT
============================================ */

export interface ArticleContent {
  format: ArticleFormat;
  body: string;
  excerpt?: string;
}

/* ============================================
   ARTICLE STATISTICS
============================================ */

export interface ArticleStats {
  views: number;
  likes: number;
  comments: number;
  readingTime: number;
}

/* ============================================
   MAIN ARTICLE
============================================ */

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;

  content: ArticleContent;

  coverImage?: ArticleImage;
  thumbnail?: string;

  author: ArticleAuthor;

  category: ArticleCategory;
  tags: ArticleTag[];

  status: ArticleStatus;

  featured: boolean;
  pinned?: boolean;

  stats: ArticleStats;

  seo?: ArticleSEO;

  publishedAt?: string;
  updatedAt?: string;
  createdAt: string;

  readingTime: number;

  language?: string;
  series?: string;
  relatedArticles?: string[];
}

/* ============================================
   ARTICLE FILTERS
============================================ */

export interface ArticleFilters {
  search?: string;
  category?: string;
  tag?: string;
  status?: ArticleStatus;
  featured?: boolean;
  author?: string;
  language?: string;
}

/* ============================================
   ARTICLE SORTING
============================================ */

export const ArticleSortBy = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
  MOST_VIEWED: 'most_viewed',
  MOST_LIKED: 'most_liked',
  TITLE_ASC: 'title_asc',
  TITLE_DESC: 'title_desc',
} as const;

export type ArticleSortBy =
  (typeof ArticleSortBy)[keyof typeof ArticleSortBy];

/* ============================================
   ARTICLE PAGINATION
============================================ */

export interface ArticlePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/* ============================================
   ARTICLE RESPONSE
============================================ */

export interface ArticleResponse {
  data: Article[];
  pagination: ArticlePagination;
  total: number;
}

/* ============================================
   ARTICLE FORM
============================================ */

export interface ArticleFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: ArticleContent;
  coverImage?: ArticleImage;
  categoryId: string;
  tags: string[];
  status: ArticleStatus;
  featured: boolean;
  seo?: ArticleSEO;
}

/* ============================================
   ARTICLE COMMENTS
============================================ */

export interface ArticleComment {
  id: string;
  articleId: string;
  author: {
    name: string;
    avatar?: string;
  };
  content: string;
  createdAt: string;
  approved: boolean;
}

/* ============================================
   ARTICLE REACTIONS
============================================ */

export interface ArticleReaction {
  articleId: string;
  likes: number;
  likedByCurrentUser?: boolean;
}

/* ============================================
   ARTICLE TABLE OF CONTENTS
============================================ */

export interface ArticleHeading {
  id: string;
  text: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

/* ============================================
   ARTICLE NAVIGATION
============================================ */

export interface ArticleNavigation {
  previous?: Pick<Article, 'id' | 'title' | 'slug'>;
  next?: Pick<Article, 'id' | 'title' | 'slug'>;
}

/* ============================================
   ARTICLE PREVIEW
============================================ */

export type ArticlePreview = Pick<
  Article,
  | 'id'
  | 'title'
  | 'slug'
  | 'excerpt'
  | 'thumbnail'
  | 'coverImage'
  | 'category'
  | 'tags'
  | 'publishedAt'
  | 'readingTime'
  | 'featured'
>;

/* ============================================
   ARTICLE UTILITIES
============================================ */

export type CreateArticleInput = Omit<
  Article,
  'id' | 'createdAt' | 'updatedAt' | 'stats'
>;

export type UpdateArticleInput = Partial<
  Omit<Article, 'id' | 'createdAt'>
>;

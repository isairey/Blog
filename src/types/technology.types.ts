
/**
 * DevBlog - Technology Types
 *
 * Defines the data structures used to manage technologies,
 * programming languages, frameworks, tools and platforms.
 *
 * @module types/technology
 * @author Isai Reyes
 */

/* ============================================
   TECHNOLOGY ENUMS
============================================ */

/**
 * Technology categories.
 */
export const TechnologyCategory = {
  LANGUAGE: 'language',
  FRAMEWORK: 'framework',
  LIBRARY: 'library',
  DATABASE: 'database',
  TOOL: 'tool',
  PLATFORM: 'platform',
  CLOUD: 'cloud',
  DEVOPS: 'devops',
  AI: 'artificial_intelligence',
  DESIGN: 'design',
  OTHER: 'other',
} as const;

export type TechnologyCategory =
  (typeof TechnologyCategory)[keyof typeof TechnologyCategory];

/**
 * Developer knowledge levels.
 */
export const TechnologyLevel = {
  BEGINNER: 'beginner',
  BASIC: 'basic',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
  EXPERT: 'expert',
} as const;

export type TechnologyLevel =
  (typeof TechnologyLevel)[keyof typeof TechnologyLevel];

/**
 * Technology usage status.
 */
export const TechnologyStatus = {
  LEARNING: 'learning',
  ACTIVE: 'active',
  EXPERIENCED: 'experienced',
  DEPRECATED: 'deprecated',
} as const;

export type TechnologyStatus =
  (typeof TechnologyStatus)[keyof typeof TechnologyStatus];

/* ============================================
   TECHNOLOGY LINKS
============================================ */

export interface TechnologyLinks {
  official?: string;
  documentation?: string;
  github?: string;
  tutorial?: string;
}

/* ============================================
   TECHNOLOGY ICON
============================================ */

export interface TechnologyIcon {
  src?: string;
  name?: string;
  alt: string;
}

/* ============================================
   TECHNOLOGY STATISTICS
============================================ */

export interface TechnologyStatistics {
  projectsUsed: number;
  yearsOfExperience?: number;
  hoursPracticed?: number;
}

/* ============================================
   TECHNOLOGY EXPERIENCE
============================================ */

export interface TechnologyExperience {
  level: TechnologyLevel;

  status: TechnologyStatus;

  yearsOfExperience?: number;

  lastUsed?: string;

  description?: string;
}

/* ============================================
   TECHNOLOGY GROUP
============================================ */

export interface TechnologyGroup {
  id: string;

  name: string;

  description?: string;

  category: TechnologyCategory;

  technologies: string[];

  order: number;

  featured?: boolean;
}

/* ============================================
   TECHNOLOGY
============================================ */

export interface Technology {
  id: string;

  name: string;

  slug: string;

  description: string;

  category: TechnologyCategory;

  icon: TechnologyIcon;

  color?: string;

  version?: string;

  experience: TechnologyExperience;

  statistics: TechnologyStatistics;

  links: TechnologyLinks;

  relatedTechnologies?: string[];

  projects?: string[];

  featured: boolean;

  order: number;

  createdAt?: string;

  updatedAt?: string;
}

/* ============================================
   TECHNOLOGY FILTERS
============================================ */

export interface TechnologyFilters {
  search?: string;

  category?: TechnologyCategory;

  level?: TechnologyLevel;

  status?: TechnologyStatus;

  featured?: boolean;
}

/* ============================================
   TECHNOLOGY SORTING
============================================ */

export const TechnologySortBy = {
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
  MOST_USED: 'most_used',
  MOST_EXPERIENCED: 'most_experienced',
  CATEGORY: 'category',
  CUSTOM: 'custom',
} as const;

export type TechnologySortBy =
  (typeof TechnologySortBy)[keyof typeof TechnologySortBy];

/* ============================================
   TECHNOLOGY PAGINATION
============================================ */

export interface TechnologyPagination {
  page: number;

  limit: number;

  total: number;

  totalPages: number;

  hasNextPage: boolean;

  hasPreviousPage: boolean;
}

/* ============================================
   TECHNOLOGY RESPONSE
============================================ */

export interface TechnologyResponse {
  success: boolean;

  message?: string;

  data: Technology[];

  pagination?: TechnologyPagination;

  total?: number;
}

/* ============================================
   TECHNOLOGY FORM
============================================ */

export interface TechnologyFormData {
  name: string;

  slug: string;

  description: string;

  category: TechnologyCategory;

  icon: TechnologyIcon;

  color?: string;

  version?: string;

  experience: TechnologyExperience;

  links: TechnologyLinks;

  featured: boolean;

  order: number;
}

/* ============================================
   TECHNOLOGY PREVIEW
============================================ */

export type TechnologyPreview = Pick<
  Technology,
  | 'id'
  | 'name'
  | 'slug'
  | 'category'
  | 'icon'
  | 'color'
  | 'experience'
  | 'featured'
>;

/* ============================================
   TECHNOLOGY SUMMARY
============================================ */

export interface TechnologySummary {
  total: number;

  byCategory: Partial<
    Record<TechnologyCategory, number>
  >;

  byLevel: Partial<
    Record<TechnologyLevel, number>
  >;

  featured: number;
}

/* ============================================
   TECHNOLOGY UTILITIES
============================================ */

export type CreateTechnologyInput = Omit<
  Technology,
  'id' | 'createdAt' | 'updatedAt'
>;

export type UpdateTechnologyInput = Partial<
  Omit<Technology, 'id' | 'createdAt'>
>;


/**
 * DevBlog - Project Types
 *
 * Defines the data structures used for portfolio projects,
 * technical documentation, architecture diagrams,
 * simulated databases, API playgrounds and case studies.
 *
 * @module types/project
 * @author Isai Reyes
 */

/* ============================================
   PROJECT ENUMS
============================================ */

/**
 * Project development status.
 */
export const ProjectStatus = {
  PLANNING: 'planning',
  IN_DEVELOPMENT: 'in_development',
  COMPLETED: 'completed',
  MAINTENANCE: 'maintenance',
  ARCHIVED: 'archived',
} as const;

export type ProjectStatus =
  (typeof ProjectStatus)[keyof typeof ProjectStatus];

/**
 * Project visibility.
 */
export const ProjectVisibility = {
  PUBLIC: 'public',
  PRIVATE: 'private',
  UNLISTED: 'unlisted',
} as const;

export type ProjectVisibility =
  (typeof ProjectVisibility)[keyof typeof ProjectVisibility];

/**
 * Project type.
 */
export const ProjectType = {
  WEB: 'web',
  MOBILE: 'mobile',
  DESKTOP: 'desktop',
  API: 'api',
  LIBRARY: 'library',
  AI: 'ai',
  MACHINE_LEARNING: 'machine_learning',
  ROBOTICS: 'robotics',
  FULL_STACK: 'full_stack',
  OTHER: 'other',
} as const;

export type ProjectType =
  (typeof ProjectType)[keyof typeof ProjectType];

/**
 * Project demo availability.
 */
export const ProjectDemoType = {
  LIVE: 'live',
  INTERACTIVE: 'interactive',
  VIDEO: 'video',
  SCREENSHOTS: 'screenshots',
  UNAVAILABLE: 'unavailable',
} as const;

export type ProjectDemoType =
  (typeof ProjectDemoType)[keyof typeof ProjectDemoType];

/* ============================================
   HTTP METHODS
============================================ */

export const HttpMethod = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

export type HttpMethod =
  (typeof HttpMethod)[keyof typeof HttpMethod];

/* ============================================
   PROJECT TECHNOLOGY
============================================ */

export interface ProjectTechnology {
  id: string;
  name: string;
  category?: string;
  icon?: string;
  version?: string;
  primary?: boolean;
}

/* ============================================
   PROJECT LINKS
============================================ */

export interface ProjectLinks {
  github?: string;
  demo?: string;
  documentation?: string;
  website?: string;
  video?: string;
  apiDocumentation?: string;
}

/* ============================================
   PROJECT IMAGE
============================================ */

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

/* ============================================
   PROJECT FEATURES
============================================ */

export interface ProjectFeature {
  id: string;
  title: string;
  description: string;
  icon?: string;
  implemented: boolean;
  featured?: boolean;
}

/* ============================================
   PROJECT OBJECTIVES
============================================ */

export interface ProjectObjective {
  id: string;
  title: string;
  description: string;
  completed?: boolean;
}

/* ============================================
   PROJECT ARCHITECTURE
============================================ */

/**
 * Architecture component types.
 */
export const ArchitectureComponentType = {
  FRONTEND: 'frontend',
  BACKEND: 'backend',
  API: 'api',
  DATABASE: 'database',
  CACHE: 'cache',
  SERVICE: 'service',
  EXTERNAL_SERVICE: 'external_service',
  AI_MODEL: 'ai_model',
  STORAGE: 'storage',
  AUTHENTICATION: 'authentication',
  OTHER: 'other',
} as const;

export type ArchitectureComponentType =
  (typeof ArchitectureComponentType)[keyof typeof ArchitectureComponentType];

/**
 * Individual architecture layer.
 */
export interface ArchitectureLayer {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  responsibilities?: string[];
}

/**
 * Individual component displayed in the live diagram.
 */
export interface ArchitectureNode {
  id: string;
  name: string;
  type: ArchitectureComponentType;
  description: string;
  technologies?: string[];

  /**
   * Optional visual position in the diagram.
   */
  position?: {
    x: number;
    y: number;
  };

  /**
   * Additional information shown when selecting a node.
   */
  details?: string[];
}

/**
 * Connection between architecture components.
 */
export interface ArchitectureConnection {
  id: string;
  source: string;
  target: string;
  label?: string;
  description?: string;
  animated?: boolean;
}

/**
 * Complete project architecture.
 */
export interface ProjectArchitecture {
  description?: string;
  pattern?: string;

  layers: ArchitectureLayer[];

  /**
   * Components used by the live architecture diagram.
   */
  nodes?: ArchitectureNode[];

  /**
   * Connections between architecture components.
   */
  connections?: ArchitectureConnection[];

  diagram?: string;
  diagramImage?: string;
}

/* ============================================
   PROJECT DATABASE SIMULATION
============================================ */

/**
 * Database column definition.
 */
export interface ProjectDatabaseColumn {
  name: string;
  type: string;

  primaryKey?: boolean;
  foreignKey?: boolean;
  nullable?: boolean;
  unique?: boolean;
  defaultValue?: unknown;

  description?: string;

  /**
   * Referenced table and column for foreign keys.
   */
  references?: {
    table: string;
    column: string;
  };
}

/**
 * Database relationship.
 */
export interface ProjectDatabaseRelationship {
  id: string;

  sourceTable: string;
  sourceColumn: string;

  targetTable: string;
  targetColumn: string;

  type: 'one-to-one' | 'one-to-many' | 'many-to-many';

  label?: string;
}

/**
 * Simulated database table.
 */
export interface ProjectDatabaseTable {
  name: string;
  description: string;

  columns: ProjectDatabaseColumn[];

  /**
   * Fictional records used by the database simulator.
   */
  sampleData: Record<string, unknown>[];
}

/**
 * Simulated database configuration.
 *
 * This structure only represents database information.
 * It does not establish a real database connection.
 */
export interface ProjectDatabase {
  engine: string;

  description: string;

  simulated: boolean;

  tables: ProjectDatabaseTable[];

  relationships?: ProjectDatabaseRelationship[];
}

/* ============================================
   PROJECT CHALLENGES
============================================ */

export interface ProjectChallenge {
  id: string;
  title: string;
  problem: string;
  solution: string;

  technologies?: string[];

  outcome?: string;
}

/* ============================================
   PROJECT API SIMULATOR
============================================ */

/**
 * API request parameter.
 */
export interface ProjectApiParameter {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  example?: unknown;
}

/**
 * API endpoint response example.
 */
export interface ProjectApiResponse {
  status: number;

  description?: string;

  headers?: Record<string, string>;

  data?: unknown;

  message?: string;
}

/**
 * Simulated API endpoint.
 */
export interface ProjectApiEndpoint {
  id: string;

  name: string;
  description: string;

  method: HttpMethod;

  path: string;

  headers?: Record<string, string>;

  parameters?: ProjectApiParameter[];

  requestBody?: unknown;

  successResponse?: unknown;

  errorResponses?: ProjectApiResponse[];

  requiresAuthentication?: boolean;

  tags?: string[];

  /**
   * Optional response delay for realistic simulation.
   */
  simulatedDelay?: number;
}

/**
 * Simulated API configuration.
 */
export interface ProjectApiConfiguration {
  baseUrl: string;

  version?: string;

  endpoints: ProjectApiEndpoint[];

  enabled: boolean;

  /**
   * Must remain true for the portfolio's simulated API.
   */
  simulated: boolean;
}

/**
 * API request entered by the visitor.
 */
export interface ProjectApiRequest {
  method: HttpMethod;

  url: string;

  headers: Record<string, string>;

  queryParams: Record<string, string>;

  body?: unknown;
}

/**
 * API execution result.
 */
export interface ProjectApiExecutionResult {
  success: boolean;

  status: number;

  statusText: string;

  data: unknown;

  headers: Record<string, string>;

  duration: number;

  timestamp: string;
}

/**
 * Console message types.
 */
export const SimulatorLogLevel = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

export type SimulatorLogLevel =
  (typeof SimulatorLogLevel)[keyof typeof SimulatorLogLevel];

/**
 * API simulator console entry.
 */
export interface ProjectSimulatorLog {
  id: string;

  level: SimulatorLogLevel;

  message: string;

  timestamp: string;
}

/* ============================================
   PROJECT CASE STUDY
============================================ */

/**
 * Technical case study for each project.
 */
export interface ProjectCaseStudy {
  introduction?: string;

  problem: string;

  solution: string;

  objectives: string[];

  requirements?: string[];

  technicalDecisions: string[];

  implementation?: string[];

  challenges: string[];

  results: string[];

  lessonsLearned?: string[];

  futureImprovements: string[];
}

/* ============================================
   PROJECT DEMO
============================================ */

export interface ProjectDemo {
  type: ProjectDemoType;

  url?: string;

  enabled: boolean;

  description?: string;

  apiPlayground?: boolean;
}

/* ============================================
   PROJECT METRICS
============================================ */

export interface ProjectMetrics {
  stars?: number;
  forks?: number;

  views: number;

  likes: number;

  contributors?: number;

  commits?: number;
}

/* ============================================
   PROJECT SEO
============================================ */

export interface ProjectSEO {
  title?: string;
  description?: string;
  keywords?: string[];

  ogImage?: string;
}

/* ============================================
   PROJECT DOCUMENTATION
============================================ */

export interface ProjectDocumentation {
  overview?: string;

  installation?: string;

  requirements?: string[];

  usage?: string;

  documentationUrl?: string;

  license?: string;
}

/* ============================================
   PROJECT MAIN INTERFACE
============================================ */

export interface Project {
  id: string;

  name: string;
  slug: string;

  shortDescription: string;
  description: string;

  type: ProjectType;

  status: ProjectStatus;
  visibility: ProjectVisibility;

  featured: boolean;
  pinned?: boolean;

  thumbnail: ProjectImage;
  gallery?: ProjectImage[];

  technologies: ProjectTechnology[];

  features: ProjectFeature[];

  objectives?: ProjectObjective[];

  /**
   * Architecture displayed in the live diagram.
   */
  architecture?: ProjectArchitecture;

  /**
   * Fictional database structure and records.
   */
  database?: ProjectDatabase;

  challenges?: ProjectChallenge[];

  links: ProjectLinks;

  demo: ProjectDemo;

  /**
   * Simulated API endpoints and configuration.
   */
  api?: ProjectApiConfiguration;

  /**
   * Technical case study.
   */
  caseStudy?: ProjectCaseStudy;

  documentation?: ProjectDocumentation;

  metrics: ProjectMetrics;

  seo?: ProjectSEO;

  category?: string;
  tags: string[];

  startDate?: string;
  endDate?: string;

  createdAt: string;
  updatedAt: string;
}

/* ============================================
   PROJECT FILTERS
============================================ */

export interface ProjectFilters {
  search?: string;

  type?: ProjectType;

  status?: ProjectStatus;

  technology?: string;

  category?: string;

  featured?: boolean;

  tags?: string[];
}

/* ============================================
   PROJECT SORTING
============================================ */

export const ProjectSortBy = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
  MOST_VIEWED: 'most_viewed',
  MOST_LIKED: 'most_liked',
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
} as const;

export type ProjectSortBy =
  (typeof ProjectSortBy)[keyof typeof ProjectSortBy];

/* ============================================
   PROJECT PAGINATION
============================================ */

export interface ProjectPagination {
  page: number;
  limit: number;

  total: number;
  totalPages: number;

  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/* ============================================
   PROJECT RESPONSE
============================================ */

export interface ProjectResponse {
  success: boolean;

  message?: string;

  data: Project[];

  pagination?: ProjectPagination;

  total?: number;
}

/* ============================================
   PROJECT FORM
============================================ */

export interface ProjectFormData {
  name: string;
  slug: string;

  shortDescription: string;
  description: string;

  type: ProjectType;

  status: ProjectStatus;
  visibility: ProjectVisibility;

  featured: boolean;

  technologies: string[];

  features: ProjectFeature[];

  links: ProjectLinks;

  category?: string;

  tags: string[];
}

/* ============================================
   PROJECT PREVIEW
============================================ */

export type ProjectPreview = Pick<
  Project,
  | 'id'
  | 'name'
  | 'slug'
  | 'shortDescription'
  | 'type'
  | 'status'
  | 'thumbnail'
  | 'technologies'
  | 'featured'
  | 'tags'
  | 'demo'
>;

/* ============================================
   PROJECT NAVIGATION
============================================ */

export interface ProjectNavigation {
  previous?: Pick<Project, 'id' | 'name' | 'slug'>;

  next?: Pick<Project, 'id' | 'name' | 'slug'>;
}

/* ============================================
   PROJECT UTILITIES
============================================ */

export type CreateProjectInput = Omit<
  Project,
  'id' | 'createdAt' | 'updatedAt' | 'metrics'
>;

export type UpdateProjectInput = Partial<
  Omit<Project, 'id' | 'createdAt'>
>;

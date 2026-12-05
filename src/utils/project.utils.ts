
/**
 * DevBlog
 * Project Utilities
 *
 * Search, filter, sort, paginate and process portfolio projects.
 *
 * @module utils/project
 * @author Isai Reyes
 */

import {
  ProjectStatus,
  ProjectVisibility,
  ProjectSortBy,
  type Project,
  type ProjectFilters,
  type ProjectPagination,
  type ProjectResponse,
  type ProjectPreview,
  type ProjectType,
} from '../types/project.types';

import { containsText } from './string.utils';

import {
  PAGINATION_CONFIG,
  CONTENT_CONFIG,
  DEFAULTS,
} from './constants';

// ============================================
// TYPES
// ============================================

export interface ProjectSearchOptions {
  searchInDescription?: boolean;
  searchInTechnologies?: boolean;
  searchInFeatures?: boolean;
  searchInTags?: boolean;
  searchInCategory?: boolean;
}

export interface ProjectStatistics {
  total: number;
  public: number;
  private: number;
  unlisted: number;
  planning: number;
  inDevelopment: number;
  completed: number;
  maintenance: number;
  archived: number;
  featured: number;
  totalViews: number;
  totalLikes: number;
  totalStars: number;
  totalForks: number;
  totalCommits: number;
  totalContributors: number;
}

export interface ProjectGrouping {
  category: string;
  projects: Project[];
  count: number;
}

export interface ProjectTechnologyGrouping {
  technology: string;
  projects: Project[];
  count: number;
}

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Normalizes text for searching.
 */
const normalizeSearchValue = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
};

/**
 * Checks whether a value matches a search query.
 */
const matchesSearchField = (
  value: string | undefined,
  query: string,
): boolean => {
  if (!value) return false;

  return containsText(value, query);
};

/**
 * Gets the project date timestamp.
 */
const getProjectTimestamp = (
  project: Project,
  field: 'createdAt' | 'updatedAt' | 'startDate' | 'endDate',
): number => {
  const value = project[field];

  if (!value) return 0;

  const timestamp = new Date(value).getTime();

  return Number.isFinite(timestamp) ? timestamp : 0;
};

/**
 * Gets the effective project date.
 */
const getProjectEffectiveTimestamp = (
  project: Project,
): number => {
  return (
    getProjectTimestamp(project, 'startDate') ||
    getProjectTimestamp(project, 'createdAt')
  );
};

/**
 * Compares two strings using Spanish locale rules.
 */
const compareStrings = (
  first: string,
  second: string,
): number => {
  return first.localeCompare(second, 'es', {
    sensitivity: 'base',
    numeric: true,
  });
};

/**
 * Checks whether a project is visible publicly.
 */
const isPubliclyVisible = (
  project: Project,
): boolean => {
  return (
    project.visibility === ProjectVisibility.PUBLIC &&
    project.status !== ProjectStatus.ARCHIVED
  );
};

// ============================================
// PROJECT VALIDATION
// ============================================

/**
 * Checks whether an object has the basic structure of a project.
 */
export const isValidProject = (
  project: unknown,
): project is Project => {
  if (!project || typeof project !== 'object') {
    return false;
  }

  const candidate = project as Project;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.length > 0 &&
    typeof candidate.slug === 'string' &&
    typeof candidate.shortDescription === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.type === 'string' &&
    typeof candidate.status === 'string' &&
    typeof candidate.visibility === 'string' &&
    typeof candidate.featured === 'boolean' &&
    typeof candidate.thumbnail === 'object' &&
    candidate.thumbnail !== null &&
    typeof candidate.thumbnail.src === 'string' &&
    typeof candidate.technologies !== 'undefined' &&
    Array.isArray(candidate.technologies) &&
    Array.isArray(candidate.features) &&
    typeof candidate.links === 'object' &&
    candidate.links !== null &&
    typeof candidate.demo === 'object' &&
    candidate.demo !== null &&
    typeof candidate.metrics === 'object' &&
    candidate.metrics !== null &&
    Array.isArray(candidate.tags)
  );
};

/**
 * Checks whether a project is completed.
 */
export const isCompletedProject = (
  project: Project,
): boolean => {
  return project.status === ProjectStatus.COMPLETED;
};

/**
 * Checks whether a project is in development.
 */
export const isProjectInDevelopment = (
  project: Project,
): boolean => {
  return project.status === ProjectStatus.IN_DEVELOPMENT;
};

/**
 * Checks whether a project is in planning.
 */
export const isProjectInPlanning = (
  project: Project,
): boolean => {
  return project.status === ProjectStatus.PLANNING;
};

/**
 * Checks whether a project is under maintenance.
 */
export const isProjectInMaintenance = (
  project: Project,
): boolean => {
  return project.status === ProjectStatus.MAINTENANCE;
};

/**
 * Checks whether a project is archived.
 */
export const isArchivedProject = (
  project: Project,
): boolean => {
  return project.status === ProjectStatus.ARCHIVED;
};

/**
 * Checks whether a project is featured.
 */
export const isFeaturedProject = (
  project: Project,
): boolean => {
  return project.featured === true;
};

/**
 * Checks whether a project is pinned.
 */
export const isPinnedProject = (
  project: Project,
): boolean => {
  return project.pinned === true;
};

/**
 * Checks whether a project is publicly accessible.
 */
export const isPublicProject = (
  project: Project,
): boolean => {
  return isPubliclyVisible(project);
};

// ============================================
// PROJECT SEARCH
// ============================================

/**
 * Searches projects by name and other fields.
 */
export const searchProjects = (
  projects: Project[],
  query: string,
  options: ProjectSearchOptions = {},
): Project[] => {
  const normalizedQuery = normalizeSearchValue(query);

  if (!normalizedQuery) {
    return [...projects];
  }

  const {
    searchInDescription = true,
    searchInTechnologies = true,
    searchInFeatures = true,
    searchInTags = true,
    searchInCategory = true,
  } = options;

  return projects.filter((project) => {
    const matchesName = matchesSearchField(
      project.name,
      normalizedQuery,
    );

    const matchesShortDescription = matchesSearchField(
      project.shortDescription,
      normalizedQuery,
    );

    const matchesDescription = searchInDescription &&
      matchesSearchField(
        project.description,
        normalizedQuery,
      );

    const matchesSlug = matchesSearchField(
      project.slug,
      normalizedQuery,
    );

    const matchesTechnologies = searchInTechnologies &&
      project.technologies.some((technology) =>
        matchesSearchField(technology.name, normalizedQuery) ||
        matchesSearchField(technology.category, normalizedQuery),
      );

    const matchesFeatures = searchInFeatures &&
      project.features.some((feature) =>
        matchesSearchField(feature.title, normalizedQuery) ||
        matchesSearchField(feature.description, normalizedQuery),
      );

    const matchesTags = searchInTags &&
      project.tags.some((tag) =>
        matchesSearchField(tag, normalizedQuery),
      );

    const matchesCategory = searchInCategory &&
      matchesSearchField(
        project.category,
        normalizedQuery,
      );

    return (
      matchesName ||
      matchesShortDescription ||
      matchesDescription ||
      matchesSlug ||
      matchesTechnologies ||
      matchesFeatures ||
      matchesTags ||
      matchesCategory
    );
  });
};

/**
 * Finds a project by ID.
 */
export const getProjectById = (
  projects: Project[],
  id: string,
): Project | undefined => {
  return projects.find((project) => project.id === id);
};

/**
 * Finds a project by its slug.
 */
export const getProjectBySlug = (
  projects: Project[],
  slug: string,
): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

/**
 * Finds projects using a specific technology.
 */
export const getProjectsByTechnology = (
  projects: Project[],
  technology: string,
): Project[] => {
  const normalizedTechnology = normalizeSearchValue(technology);

  return projects.filter((project) =>
    project.technologies.some(
      (item) =>
        normalizeSearchValue(item.name) === normalizedTechnology ||
        normalizeSearchValue(item.id) === normalizedTechnology,
    ),
  );
};

/**
 * Finds projects by type.
 */
export const getProjectsByType = (
  projects: Project[],
  type: ProjectType,
): Project[] => {
  return projects.filter((project) => project.type === type);
};

/**
 * Finds projects by category.
 */
export const getProjectsByCategory = (
  projects: Project[],
  category: string,
): Project[] => {
  const normalizedCategory = normalizeSearchValue(category);

  return projects.filter(
    (project) =>
      normalizeSearchValue(project.category ?? '') === normalizedCategory,
  );
};

/**
 * Finds projects containing a specific tag.
 */
export const getProjectsByTag = (
  projects: Project[],
  tag: string,
): Project[] => {
  const normalizedTag = normalizeSearchValue(tag);

  return projects.filter((project) =>
    project.tags.some(
      (item) => normalizeSearchValue(item) === normalizedTag,
    ),
  );
};

// ============================================
// PROJECT FILTERING
// ============================================

/**
 * Returns public projects.
 */
export const getPublicProjects = (
  projects: Project[],
): Project[] => {
  return projects.filter(isPublicProject);
};

/**
 * Returns featured projects.
 */
export const getFeaturedProjects = (
  projects: Project[],
  limit: number = CONTENT_CONFIG.MAX_FEATURED_PROJECTS,
): Project[] => {
  return projects
    .filter(isPublicProject)
    .filter(isFeaturedProject)
    .slice(0, Math.max(0, limit));
};

/**
 * Returns pinned projects.
 */
export const getPinnedProjects = (
  projects: Project[],
): Project[] => {
  return projects
    .filter(isPublicProject)
    .filter(isPinnedProject);
};

/**
 * Returns completed projects.
 */
export const getCompletedProjects = (
  projects: Project[],
): Project[] => {
  return projects.filter(isCompletedProject);
};

/**
 * Returns projects currently in development.
 */
export const getProjectsInDevelopment = (
  projects: Project[],
): Project[] => {
  return projects.filter(isProjectInDevelopment);
};

/**
 * Filters projects using ProjectFilters.
 */
export const filterProjects = (
  projects: Project[],
  filters: ProjectFilters = {},
): Project[] => {
  return projects.filter((project) => {
    if (filters.search) {
      const matches = searchProjects(
        [project],
        filters.search,
      );

      if (matches.length === 0) return false;
    }

    if (filters.type && project.type !== filters.type) {
      return false;
    }

    if (filters.status && project.status !== filters.status) {
      return false;
    }

    if (filters.category) {
      if (
        normalizeSearchValue(project.category ?? '') !==
        normalizeSearchValue(filters.category)
      ) {
        return false;
      }
    }

    if (filters.featured !== undefined) {
      if (project.featured !== filters.featured) {
        return false;
      }
    }

    if (filters.technology) {
      const normalizedTechnology = normalizeSearchValue(
        filters.technology,
      );

      const hasTechnology = project.technologies.some(
        (technology) =>
          normalizeSearchValue(technology.name) === normalizedTechnology ||
          normalizeSearchValue(technology.id) === normalizedTechnology,
      );

      if (!hasTechnology) return false;
    }

    if (filters.tags && filters.tags.length > 0) {
      const normalizedTags = filters.tags.map(normalizeSearchValue);

      const hasMatchingTag = project.tags.some((tag) =>
        normalizedTags.includes(normalizeSearchValue(tag)),
      );

      if (!hasMatchingTag) return false;
    }

    return true;
  });
};

// ============================================
// PROJECT SORTING
// ============================================

/**
 * Sorts projects using ProjectSortBy.
 */
export const sortProjects = (
  projects: Project[],
  sortBy: ProjectSortBy = ProjectSortBy.NEWEST,
): Project[] => {
  const result = [...projects];

  switch (sortBy) {
    case ProjectSortBy.NEWEST:
      return result.sort(
        (a, b) =>
          getProjectEffectiveTimestamp(b) -
          getProjectEffectiveTimestamp(a),
      );

    case ProjectSortBy.OLDEST:
      return result.sort(
        (a, b) =>
          getProjectEffectiveTimestamp(a) -
          getProjectEffectiveTimestamp(b),
      );

    case ProjectSortBy.MOST_VIEWED:
      return result.sort(
        (a, b) => b.metrics.views - a.metrics.views,
      );

    case ProjectSortBy.MOST_LIKED:
      return result.sort(
        (a, b) => b.metrics.likes - a.metrics.likes,
      );

    case ProjectSortBy.NAME_ASC:
      return result.sort(
        (a, b) => compareStrings(a.name, b.name),
      );

    case ProjectSortBy.NAME_DESC:
      return result.sort(
        (a, b) => compareStrings(b.name, a.name),
      );

    default:
      return result;
  }
};

/**
 * Sorts projects by GitHub stars.
 */
export const sortProjectsByStars = (
  projects: Project[],
  direction: 'asc' | 'desc' = 'desc',
): Project[] => {
  return [...projects].sort((a, b) => {
    const difference =
      (a.metrics.stars ?? 0) - (b.metrics.stars ?? 0);

    return direction === 'asc' ? difference : -difference;
  });
};

/**
 * Sorts projects by forks.
 */
export const sortProjectsByForks = (
  projects: Project[],
  direction: 'asc' | 'desc' = 'desc',
): Project[] => {
  return [...projects].sort((a, b) => {
    const difference =
      (a.metrics.forks ?? 0) - (b.metrics.forks ?? 0);

    return direction === 'asc' ? difference : -difference;
  });
};

/**
 * Sorts projects by number of technologies.
 */
export const sortProjectsByTechnologyCount = (
  projects: Project[],
  direction: 'asc' | 'desc' = 'desc',
): Project[] => {
  return [...projects].sort((a, b) => {
    const difference =
      a.technologies.length - b.technologies.length;

    return direction === 'asc' ? difference : -difference;
  });
};

// ============================================
// PROJECT PAGINATION
// ============================================

/**
 * Calculates project pagination metadata.
 */
export const getProjectPagination = (
  total: number,
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.PROJECTS_PAGE_SIZE,
): ProjectPagination => {
  const safeTotal = Number.isFinite(total)
    ? Math.max(0, Math.floor(total))
    : 0;

  const safeLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : PAGINATION_CONFIG.PROJECTS_PAGE_SIZE;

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

/**
 * Returns a specific page of projects.
 */
export const paginateProjects = (
  projects: Project[],
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.PROJECTS_PAGE_SIZE,
): Project[] => {
  const pagination = getProjectPagination(
    projects.length,
    page,
    limit,
  );

  const startIndex =
    (pagination.page - 1) * pagination.limit;

  return projects.slice(
    startIndex,
    startIndex + pagination.limit,
  );
};

/**
 * Filters, sorts and paginates projects.
 */
export const getProjectsPage = (
  projects: Project[],
  filters: ProjectFilters = {},
  sortBy: ProjectSortBy = ProjectSortBy.NEWEST,
  page: number = PAGINATION_CONFIG.DEFAULT_PAGE,
  limit: number = PAGINATION_CONFIG.PROJECTS_PAGE_SIZE,
): ProjectResponse => {
  const filteredProjects = filterProjects(
    projects,
    filters,
  );

  const sortedProjects = sortProjects(
    filteredProjects,
    sortBy,
  );

  const pagination = getProjectPagination(
    sortedProjects.length,
    page,
    limit,
  );

  const data = paginateProjects(
    sortedProjects,
    pagination.page,
    pagination.limit,
  );

  return {
    success: true,
    data,
    pagination,
    total: filteredProjects.length,
  };
};

// ============================================
// PROJECT PREVIEWS
// ============================================

/**
 * Creates a lightweight project preview.
 */
export const createProjectPreview = (
  project: Project,
): ProjectPreview => {
  return {
    id: project.id,
    name: project.name,
    slug: project.slug,
    shortDescription: project.shortDescription,
    type: project.type,
    status: project.status,
    thumbnail: project.thumbnail,
    technologies: project.technologies,
    featured: project.featured,
    tags: project.tags,
    demo: project.demo,
  };
};

/**
 * Creates previews for multiple projects.
 */
export const createProjectPreviews = (
  projects: Project[],
): ProjectPreview[] => {
  return projects.map(createProjectPreview);
};

// ============================================
// RELATED PROJECTS
// ============================================

/**
 * Finds projects related by technologies, tags and category.
 */
export const getRelatedProjects = (
  projects: Project[],
  currentProject: Project,
  limit = 3,
): Project[] => {
  const currentTechnologyIds = new Set(
    currentProject.technologies.map(
      (technology) => normalizeSearchValue(technology.id),
    ),
  );

  const currentTechnologyNames = new Set(
    currentProject.technologies.map(
      (technology) => normalizeSearchValue(technology.name),
    ),
  );

  const currentTags = new Set(
    currentProject.tags.map(normalizeSearchValue),
  );

  return projects
    .filter(
      (project) =>
        project.id !== currentProject.id &&
        isPublicProject(project),
    )
    .map((project) => {
      let score = 0;

      if (
        currentProject.category &&
        project.category === currentProject.category
      ) {
        score += 3;
      }

      project.technologies.forEach((technology) => {
        if (
          currentTechnologyIds.has(
            normalizeSearchValue(technology.id),
          ) ||
          currentTechnologyNames.has(
            normalizeSearchValue(technology.name),
          )
        ) {
          score += 2;
        }
      });

      project.tags.forEach((tag) => {
        if (currentTags.has(normalizeSearchValue(tag))) {
          score += 1;
        }
      });

      if (project.type === currentProject.type) {
        score += 1;
      }

      return { project, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(0, limit))
    .map((item) => item.project);
};

// ============================================
// PROJECT GROUPING
// ============================================

/**
 * Groups projects by category.
 */
export const groupProjectsByCategory = (
  projects: Project[],
): ProjectGrouping[] => {
  const groups = new Map<string, ProjectGrouping>();

  projects.forEach((project) => {
    const category = project.category || 'uncategorized';

    const existing = groups.get(category);

    if (existing) {
      existing.projects.push(project);
      existing.count += 1;
    } else {
      groups.set(category, {
        category,
        projects: [project],
        count: 1,
      });
    }
  });

  return Array.from(groups.values());
};

/**
 * Groups projects by project type.
 */
export const groupProjectsByType = (
  projects: Project[],
): Map<ProjectType, Project[]> => {
  const groups = new Map<ProjectType, Project[]>();

  projects.forEach((project) => {
    const existing = groups.get(project.type);

    if (existing) {
      existing.push(project);
    } else {
      groups.set(project.type, [project]);
    }
  });

  return groups;
};

/**
 * Groups projects by technology.
 */
export const groupProjectsByTechnology = (
  projects: Project[],
): ProjectTechnologyGrouping[] => {
  const groups = new Map<string, ProjectTechnologyGrouping>();

  projects.forEach((project) => {
    project.technologies.forEach((technology) => {
      const key = technology.id || technology.name;

      const existing = groups.get(key);

      if (existing) {
        if (!existing.projects.some((item) => item.id === project.id)) {
          existing.projects.push(project);
          existing.count += 1;
        }
      } else {
        groups.set(key, {
          technology: technology.name,
          projects: [project],
          count: 1,
        });
      }
    });
  });

  return Array.from(groups.values());
};

// ============================================
// PROJECT STATISTICS
// ============================================

/**
 * Calculates portfolio project statistics.
 */
export const getProjectStatistics = (
  projects: Project[],
): ProjectStatistics => {
  const sumMetric = (
    selector: (project: Project) => number | undefined,
  ): number => {
    return projects.reduce(
      (total, project) => total + (selector(project) ?? 0),
      0,
    );
  };

  return {
    total: projects.length,

    public: projects.filter(
      (project) => project.visibility === ProjectVisibility.PUBLIC,
    ).length,

    private: projects.filter(
      (project) => project.visibility === ProjectVisibility.PRIVATE,
    ).length,

    unlisted: projects.filter(
      (project) => project.visibility === ProjectVisibility.UNLISTED,
    ).length,

    planning: projects.filter(
      (project) => project.status === ProjectStatus.PLANNING,
    ).length,

    inDevelopment: projects.filter(
      (project) => project.status === ProjectStatus.IN_DEVELOPMENT,
    ).length,

    completed: projects.filter(isCompletedProject).length,

    maintenance: projects.filter(
      (project) => project.status === ProjectStatus.MAINTENANCE,
    ).length,

    archived: projects.filter(isArchivedProject).length,

    featured: projects.filter(isFeaturedProject).length,

    totalViews: sumMetric((project) => project.metrics.views),

    totalLikes: sumMetric((project) => project.metrics.likes),

    totalStars: sumMetric((project) => project.metrics.stars),

    totalForks: sumMetric((project) => project.metrics.forks),

    totalCommits: sumMetric((project) => project.metrics.commits),

    totalContributors: sumMetric(
      (project) => project.metrics.contributors,
    ),
  };
};

// ============================================
// PROJECT NAVIGATION
// ============================================

/**
 * Gets the previous and next projects.
 */
export const getProjectNavigation = (
  projects: Project[],
  currentProject: Project,
): {
  previous?: Pick<Project, 'id' | 'name' | 'slug'>;
  next?: Pick<Project, 'id' | 'name' | 'slug'>;
} => {
  const index = projects.findIndex(
    (project) => project.id === currentProject.id,
  );

  if (index === -1) {
    return {};
  }

  const previousProject = projects[index - 1];
  const nextProject = projects[index + 1];

  return {
    ...(previousProject && {
      previous: {
        id: previousProject.id,
        name: previousProject.name,
        slug: previousProject.slug,
      },
    }),

    ...(nextProject && {
      next: {
        id: nextProject.id,
        name: nextProject.name,
        slug: nextProject.slug,
      },
    }),
  };
};

// ============================================
// PROJECT CONTENT HELPERS
// ============================================

/**
 * Gets the project's thumbnail.
 */
export const getProjectThumbnail = (
  project: Project,
): string => {
  return (
    project.thumbnail.src ||
    DEFAULTS.PROJECT_IMAGE
  );
};

/**
 * Gets the thumbnail alternative text.
 */
export const getProjectThumbnailAlt = (
  project: Project,
): string => {
  return project.thumbnail.alt || project.name;
};

/**
 * Gets the project's short description.
 */
export const getProjectDescription = (
  project: Project,
): string => {
  return (
    project.shortDescription ||
    project.description
  );
};

/**
 * Gets the project's technology names.
 */
export const getProjectTechnologyNames = (
  project: Project,
): string[] => {
  return project.technologies.map(
    (technology) => technology.name,
  );
};

/**
 * Gets the primary technologies.
 */
export const getPrimaryTechnologies = (
  project: Project,
): Project['technologies'] => {
  return project.technologies.filter(
    (technology) => technology.primary === true,
  );
};

/**
 * Gets the project's GitHub URL.
 */
export const getProjectGitHubURL = (
  project: Project,
): string | undefined => {
  return project.links.github;
};

/**
 * Gets the project's demo URL.
 */
export const getProjectDemoURL = (
  project: Project,
): string | undefined => {
  return project.demo.url || project.links.demo;
};

/**
 * Gets the project's documentation URL.
 */
export const getProjectDocumentationURL = (
  project: Project,
): string | undefined => {
  return (
    project.documentation?.documentationUrl ||
    project.links.documentation
  );
};

/**
 * Checks whether a project has a GitHub repository.
 */
export const hasProjectGitHub = (
  project: Project,
): boolean => {
  return Boolean(project.links.github);
};

/**
 * Checks whether a project has an available demo.
 */
export const hasProjectDemo = (
  project: Project,
): boolean => {
  return (
    project.demo.enabled &&
    project.demo.type !== 'unavailable'
  );
};

/**
 * Checks whether a project has a case study.
 */
export const hasProjectCaseStudy = (
  project: Project,
): boolean => {
  return Boolean(project.caseStudy);
};

/**
 * Checks whether a project has an architecture diagram.
 */
export const hasProjectArchitecture = (
  project: Project,
): boolean => {
  return Boolean(
    project.architecture &&
    (
      project.architecture.nodes?.length ||
      project.architecture.layers.length ||
      project.architecture.diagram ||
      project.architecture.diagramImage
    ),
  );
};

/**
 * Checks whether a project has a simulated database.
 */
export const hasProjectDatabase = (
  project: Project,
): boolean => {
  return Boolean(project.database);
};

/**
 * Checks whether a project has an API playground.
 */
export const hasProjectAPIPlayground = (
  project: Project,
): boolean => {
  return Boolean(
    project.api?.enabled &&
    project.api.simulated &&
    project.api.endpoints.length > 0,
  );
};

/**
 * Checks whether a project has technologies.
 */
export const hasProjectTechnologies = (
  project: Project,
): boolean => {
  return project.technologies.length > 0;
};

/**
 * Checks whether a project has features.
 */
export const hasProjectFeatures = (
  project: Project,
): boolean => {
  return project.features.length > 0;
};

/**
 * Gets implemented project features.
 */
export const getImplementedFeatures = (
  project: Project,
): Project['features'] => {
  return project.features.filter(
    (feature) => feature.implemented,
  );
};

/**
 * Gets pending project features.
 */
export const getPendingFeatures = (
  project: Project,
): Project['features'] => {
  return project.features.filter(
    (feature) => !feature.implemented,
  );
};

/**
 * Calculates feature implementation percentage.
 */
export const getFeatureCompletionPercentage = (
  project: Project,
): number => {
  if (project.features.length === 0) {
    return 0;
  }

  const implemented = getImplementedFeatures(project).length;

  return Math.round(
    (implemented / project.features.length) * 100,
  );
};

/**
 * Gets the number of days between project start and end.
 */
export const getProjectDurationInDays = (
  project: Project,
): number | null => {
  if (!project.startDate || !project.endDate) {
    return null;
  }

  const start = new Date(project.startDate).getTime();
  const end = new Date(project.endDate).getTime();

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end < start
  ) {
    return null;
  }

  return Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24),
  );
};

// ============================================
// EXPORTS
// ============================================

export default {
  isValidProject,
  isCompletedProject,
  isProjectInDevelopment,
  isProjectInPlanning,
  isProjectInMaintenance,
  isArchivedProject,
  isFeaturedProject,
  isPinnedProject,
  isPublicProject,

  searchProjects,
  getProjectById,
  getProjectBySlug,
  getProjectsByTechnology,
  getProjectsByType,
  getProjectsByCategory,
  getProjectsByTag,

  getPublicProjects,
  getFeaturedProjects,
  getPinnedProjects,
  getCompletedProjects,
  getProjectsInDevelopment,
  filterProjects,

  sortProjects,
  sortProjectsByStars,
  sortProjectsByForks,
  sortProjectsByTechnologyCount,

  getProjectPagination,
  paginateProjects,
  getProjectsPage,

  createProjectPreview,
  createProjectPreviews,

  getRelatedProjects,

  groupProjectsByCategory,
  groupProjectsByType,
  groupProjectsByTechnology,

  getProjectStatistics,
  getProjectNavigation,

  getProjectThumbnail,
  getProjectThumbnailAlt,
  getProjectDescription,
  getProjectTechnologyNames,
  getPrimaryTechnologies,

  getProjectGitHubURL,
  getProjectDemoURL,
  getProjectDocumentationURL,

  hasProjectGitHub,
  hasProjectDemo,
  hasProjectCaseStudy,
  hasProjectArchitecture,
  hasProjectDatabase,
  hasProjectAPIPlayground,
  hasProjectTechnologies,
  hasProjectFeatures,

  getImplementedFeatures,
  getPendingFeatures,
  getFeatureCompletionPercentage,
  getProjectDurationInDays,
};

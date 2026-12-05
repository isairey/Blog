
// Main section
export { default as ProjectsSection } from './ProjectsSection';

// Project components
export { default as ProjectCard } from './components/ProjectCard';
export { default as ProjectGrid } from './components/ProjectGrid';
export { default as ProjectFeatured } from './components/ProjectFeatured';
export { default as ProjectFilters } from './components/ProjectFilters';
export { default as ProjectTechnologies } from './components/ProjectTechnologies';
export { default as ProjectLinks } from './components/ProjectLinks';

// Project types
export type {
  Project,
  ProjectCategory,
} from './components/ProjectCard';

export type {
  ProjectFilterCategory,
} from './components/ProjectFilters';


import { useState } from 'react';

import type { ProjectCategory } from './ProjectCard';

export type ProjectFilterCategory = 'all' | ProjectCategory;

interface FilterOption {
  id: ProjectFilterCategory;
  label: string;
}

interface ProjectFiltersProps {
  selectedCategory?: ProjectFilterCategory;
  onCategoryChange?: (category: ProjectFilterCategory) => void;
  className?: string;
}

const filterOptions: FilterOption[] = [
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Desarrollo web' },
  { id: 'mobile', label: 'Móvil' },
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'Inteligencia artificial' },
  { id: 'desktop', label: 'Escritorio' },
  { id: 'other', label: 'Otros' },
];

function ProjectFilters({
  selectedCategory,
  onCategoryChange,
  className = '',
}: ProjectFiltersProps) {
  const [internalCategory, setInternalCategory] =
    useState<ProjectFilterCategory>('all');

  const activeCategory = selectedCategory ?? internalCategory;

  const handleCategoryChange = (category: ProjectFilterCategory) => {
    setInternalCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <nav
      className={`project-filters ${className}`.trim()}
      aria-label="Filtrar proyectos por categoría"
    >
      <div className="project-filters__list">
        {filterOptions.map((option) => {
          const isActive = activeCategory === option.id;

          return (
            <button
              key={option.id}
              type="button"
              className={`project-filters__button ${
                isActive ? 'project-filters__button--active' : ''
              }`.trim()}
              aria-pressed={isActive}
              onClick={() => handleCategoryChange(option.id)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default ProjectFilters;

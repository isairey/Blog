
import { useState } from 'react';
import {
  Brain,
  Code2,
  Database,
  Layers3,
  LayoutGrid,
  Server,
} from 'lucide-react';

export type BlogCategory =
  | 'all'
  | 'development'
  | 'backend'
  | 'frontend'
  | 'database'
  | 'artificial-intelligence'
  | 'architecture';

interface BlogFilterOption {
  id: BlogCategory;
  label: string;
  icon: typeof LayoutGrid;
}

interface BlogFiltersProps {
  selectedCategory?: BlogCategory;
  onCategoryChange?: (category: BlogCategory) => void;
  showIcons?: boolean;
  className?: string;
}

const filterOptions: BlogFilterOption[] = [
  {
    id: 'all',
    label: 'Todos',
    icon: LayoutGrid,
  },
  {
    id: 'development',
    label: 'Desarrollo',
    icon: Code2,
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: LayoutGrid,
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
  },
  {
    id: 'database',
    label: 'Bases de datos',
    icon: Database,
  },
  {
    id: 'artificial-intelligence',
    label: 'Inteligencia artificial',
    icon: Brain,
  },
  {
    id: 'architecture',
    label: 'Arquitectura',
    icon: Layers3,
  },
];

export default function BlogFilters({
  selectedCategory,
  onCategoryChange,
  showIcons = true,
  className = '',
}: BlogFiltersProps) {
  const [internalCategory, setInternalCategory] =
    useState<BlogCategory>('all');

  const isControlled = selectedCategory !== undefined;

  const activeCategory = isControlled
    ? selectedCategory
    : internalCategory;

  const handleCategoryChange = (category: BlogCategory) => {
    if (!isControlled) {
      setInternalCategory(category);
    }

    onCategoryChange?.(category);
  };

  const containerClasses = [
    'blog-filters',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav
      className={containerClasses}
      aria-label="Filtrar artículos por categoría"
    >
      <div className="blog-filters__list">
        {filterOptions.map((option) => {
          const Icon = option.icon;
          const isActive = activeCategory === option.id;

          return (
            <button
              key={option.id}
              type="button"
              className={[
                'blog-filters__button',
                isActive ? 'blog-filters__button--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleCategoryChange(option.id)}
              aria-pressed={isActive}
            >
              {showIcons && (
                <Icon
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              )}

              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

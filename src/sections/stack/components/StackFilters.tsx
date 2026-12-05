
import { useState } from 'react';
import {
  Layers3,
  Code2,
  Server,
  Database,
  Container,
  BrainCircuit,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { StackCategoryType } from './StackCategory';

export type StackFilterCategory = 'all' | StackCategoryType;

interface StackFilter {
  id: StackFilterCategory;
  label: string;
  icon: LucideIcon;
}

interface StackFiltersProps {
  selectedCategory?: StackFilterCategory;
  onCategoryChange?: (category: StackFilterCategory) => void;
  showIcons?: boolean;
  showCounts?: boolean;
  counts?: Partial<Record<StackFilterCategory, number>>;
  className?: string;
}

const filters: StackFilter[] = [
  {
    id: 'all',
    label: 'Todas',
    icon: Layers3,
  },
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Code2,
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
    id: 'devops',
    label: 'DevOps',
    icon: Container,
  },
  {
    id: 'ai',
    label: 'Inteligencia artificial',
    icon: BrainCircuit,
  },
];

function StackFilters({
  selectedCategory,
  onCategoryChange,
  showIcons = true,
  showCounts = false,
  counts,
  className = '',
}: StackFiltersProps) {
  const [internalCategory, setInternalCategory] =
    useState<StackFilterCategory>('all');

  const activeCategory = selectedCategory ?? internalCategory;

  const handleCategoryChange = (category: StackFilterCategory) => {
    setInternalCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <div
      className={`stack-filters ${className}`.trim()}
      role="group"
      aria-label="Filtrar tecnologías por categoría"
    >
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isActive = activeCategory === filter.id;
        const count = counts?.[filter.id];

        return (
          <button
            key={filter.id}
            type="button"
            className={[
              'stack-filters__button',
              isActive ? 'stack-filters__button--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleCategoryChange(filter.id)}
            aria-pressed={isActive}
          >
            {showIcons && (
              <Icon
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            )}

            <span className="stack-filters__label">
              {filter.label}
            </span>

            {showCounts && count !== undefined && (
              <span className="stack-filters__count">
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default StackFilters;

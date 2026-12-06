
import { useState } from 'react';

import {
  Layers3,
  Code2,
  Server,
  Database,
  Container,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { StackCategoryType } from './StackCategory';

import './StackFilters.css';

export type StackFilterCategory = 'all' | StackCategoryType;

interface StackFilter {
  id: StackFilterCategory;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  color: string;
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
    shortLabel: 'ALL',
    icon: Layers3,
    color: '#B2E85A',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'FE',
    icon: Code2,
    color: '#B2E85A',
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'BE',
    icon: Server,
    color: '#A788F6',
  },
  {
    id: 'database',
    label: 'Bases de datos',
    shortLabel: 'DB',
    icon: Database,
    color: '#69DDF3',
  },
  {
    id: 'devops',
    label: 'DevOps',
    shortLabel: 'OPS',
    icon: Container,
    color: '#F2C75C',
  },
  {
    id: 'ai',
    label: 'Inteligencia artificial',
    shortLabel: 'AI',
    icon: BrainCircuit,
    color: '#F77F98',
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
    <div className={`stack-filters ${className}`.trim()}>
      <div className="stack-filters__heading">
        <div className="stack-filters__heading-icon">
          <Sparkles size={17} />
        </div>

        <div>
          <span className="stack-filters__eyebrow">
            EXPLORAR TECNOLOGÍAS
          </span>

          <p className="stack-filters__description">
            Filtra por área de especialización
          </p>
        </div>

        <span className="stack-filters__heading-decoration">
          ✳
        </span>
      </div>

      <div
        className="stack-filters__list"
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
              style={
                {
                  '--filter-color': filter.color,
                } as React.CSSProperties
              }
              onClick={() => handleCategoryChange(filter.id)}
              aria-pressed={isActive}
            >
              <span className="stack-filters__button-icon">
                {showIcons && (
                  <Icon
                    size={18}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                )}
              </span>

              <span className="stack-filters__label">
                {filter.label}
              </span>

              {showCounts && count !== undefined && (
                <span className="stack-filters__count">
                  {count}
                </span>
              )}

              <span className="stack-filters__short-label">
                {filter.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="stack-filters__footer">
        <span className="stack-filters__footer-dot" />

        <span>
          {activeCategory === 'all'
            ? 'Mostrando todas las tecnologías'
            : `Explorando ${filters.find((filter) => filter.id === activeCategory)?.label}`}
        </span>

        <span className="stack-filters__footer-symbol">+</span>
      </div>
    </div>
  );
}

export default StackFilters;

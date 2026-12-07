
import { useState } from 'react';

import {
  Brain,
  Check,
  Code2,
  Database,
  Layers3,
  LayoutGrid,
  Server,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import './BlogFilters.css';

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
  shortLabel: string;
  description: string;
  code: string;
  icon: LucideIcon;
  color: string;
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
    shortLabel: 'Todos',
    description: 'Todo el contenido',
    code: 'ALL',
    icon: LayoutGrid,
    color: 'green',
  },
  {
    id: 'development',
    label: 'Desarrollo',
    shortLabel: 'Desarrollo',
    description: 'Programación',
    code: 'DEV',
    icon: Code2,
    color: 'yellow',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'Frontend',
    description: 'Interfaces y UI',
    code: 'UI',
    icon: LayoutGrid,
    color: 'purple',
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Backend',
    description: 'APIs y servicios',
    code: 'API',
    icon: Server,
    color: 'cyan',
  },
  {
    id: 'database',
    label: 'Bases de datos',
    shortLabel: 'Bases de datos',
    description: 'Persistencia',
    code: 'DB',
    icon: Database,
    color: 'pink',
  },
  {
    id: 'artificial-intelligence',
    label: 'Inteligencia artificial',
    shortLabel: 'IA',
    description: 'ML y modelos',
    code: 'AI',
    icon: Brain,
    color: 'purple',
  },
  {
    id: 'architecture',
    label: 'Arquitectura',
    shortLabel: 'Arquitectura',
    description: 'Diseño de sistemas',
    code: 'ARC',
    icon: Layers3,
    color: 'yellow',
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
    if (category === activeCategory) return;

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
      {/* Encabezado */}
      <div className="blog-filters__header">
        <div className="blog-filters__heading">
          <span className="blog-filters__heading-icon">
            <Layers3 size={18} aria-hidden="true" />
          </span>

          <div>
            <span className="blog-filters__eyebrow">
              EXPLORAR CONTENIDO
            </span>

            <h3 className="blog-filters__title">
              Categorías
            </h3>
          </div>
        </div>

        <span className="blog-filters__count">
          {filterOptions.length.toString().padStart(2, '0')} TOPICS
        </span>
      </div>

      {/* Filtros */}
      <div className="blog-filters__list">
        {filterOptions.map((option, index) => {
          const Icon = option.icon;
          const isActive = activeCategory === option.id;

          return (
            <button
              key={option.id}
              type="button"
              className={[
                'blog-filters__button',
                `blog-filters__button--${option.color}`,
                isActive ? 'blog-filters__button--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleCategoryChange(option.id)}
              aria-pressed={isActive}
            >
              {showIcons && (
                <span className="blog-filters__button-icon">
                  <Icon
                    size={19}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              )}

              <span className="blog-filters__button-content">
                <span className="blog-filters__button-label">
                  {option.label}
                </span>

                <span className="blog-filters__button-description">
                  {option.description}
                </span>
              </span>

              <span className="blog-filters__button-code">
                {option.code}
              </span>

              <span className="blog-filters__button-check">
                {isActive ? (
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                ) : (
                  String(index + 1).padStart(2, '0')
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Estado seleccionado */}
      <div className="blog-filters__footer">
        <span className="blog-filters__footer-dot" />

        <span>
          FILTRO ACTIVO:
        </span>

        <strong>
          {filterOptions.find(
            (option) => option.id === activeCategory,
          )?.shortLabel ?? 'Todos'}
        </strong>
      </div>
    </nav>
  );
}

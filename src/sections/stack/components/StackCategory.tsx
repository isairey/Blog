
import { useState, type ReactNode } from 'react';

import {
  Code2,
  Server,
  Database,
  Container,
  BrainCircuit,
  Layers3,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

import './StackCategory.css';

export type StackCategoryType =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'ai'
  | 'other';

interface StackCategoryProps {
  id: string;
  title: string;
  description?: string;
  category: StackCategoryType;
  children: ReactNode;
  icon?: ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

const categoryConfig: Record<
  StackCategoryType,
  {
    icon: ReactNode;
    label: string;
    color: string;
    abbreviation: string;
    symbol: string;
  }
> = {
  frontend: {
    icon: <Code2 size={23} strokeWidth={2} />,
    label: 'INTERFACES Y EXPERIENCIA',
    color: '#B2E85A',
    abbreviation: 'FE',
    symbol: '</>',
  },
  backend: {
    icon: <Server size={23} strokeWidth={2} />,
    label: 'LÓGICA Y SERVICIOS',
    color: '#A788F6',
    abbreviation: 'BE',
    symbol: '{ }',
  },
  database: {
    icon: <Database size={23} strokeWidth={2} />,
    label: 'DATOS Y PERSISTENCIA',
    color: '#69DDF3',
    abbreviation: 'DB',
    symbol: '◉',
  },
  devops: {
    icon: <Container size={23} strokeWidth={2} />,
    label: 'INFRAESTRUCTURA Y TOOLS',
    color: '#F2C75C',
    abbreviation: 'OPS',
    symbol: '⌘',
  },
  ai: {
    icon: <BrainCircuit size={23} strokeWidth={2} />,
    label: 'INTELIGENCIA ARTIFICIAL',
    color: '#F77F98',
    abbreviation: 'AI',
    symbol: '✳',
  },
  other: {
    icon: <Layers3 size={23} strokeWidth={2} />,
    label: 'OTRAS HERRAMIENTAS',
    color: '#ECECEC',
    abbreviation: 'ETC',
    symbol: '✦',
  },
};

function StackCategory({
  id,
  title,
  description,
  category,
  children,
  icon,
  collapsible = false,
  defaultExpanded = true,
  className = '',
}: StackCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const config = categoryConfig[category];
  const categoryIcon = icon ?? config.icon;

  const categoryStyle = {
    '--category-color': config.color,
  } as React.CSSProperties;

  return (
    <section
      id={id}
      className={[
        'stack-category',
        `stack-category--${category}`,
        isExpanded ? 'stack-category--expanded' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={categoryStyle}
      aria-labelledby={`${id}-title`}
    >
      <div className="stack-category__decoration" aria-hidden="true">
        <span className="stack-category__decoration-symbol">
          {config.symbol}
        </span>

        <span className="stack-category__decoration-star">
          ✳
        </span>

        <span className="stack-category__decoration-circle" />
      </div>

      <header className="stack-category__header">
        <div className="stack-category__heading">
          <div className="stack-category__icon" aria-hidden="true">
            {categoryIcon}
          </div>

          <div className="stack-category__information">
            <span className="stack-category__eyebrow">
              {config.label}
            </span>

            <h3
              id={`${id}-title`}
              className="stack-category__title"
            >
              {title}
            </h3>

            {description && (
              <p className="stack-category__description">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="stack-category__metadata">
          <span className="stack-category__badge">
            {config.abbreviation}
          </span>

          {collapsible && (
            <button
              type="button"
              className="stack-category__toggle"
              onClick={() => setIsExpanded((previous) => !previous)}
              aria-expanded={isExpanded}
              aria-controls={`${id}-content`}
              aria-label={
                isExpanded
                  ? `Contraer ${title}`
                  : `Expandir ${title}`
              }
            >
              <span className="stack-category__toggle-label">
                {isExpanded ? 'Ocultar' : 'Ver tecnologías'}
              </span>

              <ChevronDown
                size={18}
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </button>
          )}

          {!collapsible && (
            <span className="stack-category__static-icon">
              <ArrowUpRight size={19} />
            </span>
          )}
        </div>
      </header>

      <div
        id={`${id}-content`}
        className={[
          'stack-category__content',
          isExpanded ? 'stack-category__content--visible' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        hidden={!isExpanded}
      >
        {children}
      </div>

      <footer className="stack-category__footer">
        <div className="stack-category__footer-decoration">
          <Sparkles size={14} />
        </div>

        <span>{config.abbreviation} / DEV STACK</span>

        <span className="stack-category__footer-line" />

        <span className="stack-category__footer-symbol">+</span>
      </footer>
    </section>
  );
}

export default StackCategory;

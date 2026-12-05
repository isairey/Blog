
import type { ReactNode } from 'react';
import {
  Code2,
  Server,
  Database,
  Container,
  BrainCircuit,
  Layers3,
  ChevronDown,
} from 'lucide-react';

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

const categoryIcons: Record<StackCategoryType, ReactNode> = {
  frontend: <Code2 size={22} strokeWidth={1.8} />,
  backend: <Server size={22} strokeWidth={1.8} />,
  database: <Database size={22} strokeWidth={1.8} />,
  devops: <Container size={22} strokeWidth={1.8} />,
  ai: <BrainCircuit size={22} strokeWidth={1.8} />,
  other: <Layers3 size={22} strokeWidth={1.8} />,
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
  const categoryIcon = icon ?? categoryIcons[category];

  return (
    <section
      id={id}
      className={`stack-category stack-category--${category} ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <div className="stack-category__header">
        <div className="stack-category__heading">
          <div className="stack-category__icon" aria-hidden="true">
            {categoryIcon}
          </div>

          <div className="stack-category__information">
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

        {collapsible && (
          <details
            className="stack-category__details"
            open={defaultExpanded}
          >
            <summary className="stack-category__toggle">
              <span className="stack-category__toggle-label">
                Ver tecnologías
              </span>
              <ChevronDown
                size={18}
                aria-hidden="true"
              />
            </summary>

            <div className="stack-category__content">
              {children}
            </div>
          </details>
        )}
      </div>

      {!collapsible && (
        <div className="stack-category__content">
          {children}
        </div>
      )}
    </section>
  );
}

export default StackCategory;

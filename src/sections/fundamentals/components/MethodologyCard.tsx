
import {
  CheckCircle2,
  Code2,
  GitBranch,
  Layers3,
  Lightbulb,
  ShieldCheck,
  Target,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type MethodologyCategory =
  | 'methodology'
  | 'principle'
  | 'practice'
  | 'workflow';

export interface Methodology {
  id: string;
  title: string;
  description: string;
  category: MethodologyCategory;
  icon?: LucideIcon;
  tags?: string[];
  featured?: boolean;
}

interface MethodologyCardProps {
  methodologies?: Methodology[];
  title?: string;
  description?: string;
  showCategories?: boolean;
  showTags?: boolean;
  columns?: 1 | 2 | 3;
  className?: string;
}

const defaultMethodologies: Methodology[] = [
  {
    id: 'solid',
    title: 'Principios SOLID',
    description:
      'Aplicación de principios de diseño orientado a objetos para desarrollar sistemas flexibles, mantenibles y extensibles.',
    category: 'principle',
    icon: ShieldCheck,
    tags: ['SRP', 'OCP', 'LSP', 'ISP', 'DIP'],
    featured: true,
  },
  {
    id: 'clean-code',
    title: 'Clean Code',
    description:
      'Escritura de código claro, consistente y fácil de comprender, probar y mantener.',
    category: 'practice',
    icon: Code2,
    tags: ['Legibilidad', 'Refactorización', 'Mantenibilidad'],
  },
  {
    id: 'git-flow',
    title: 'Git Workflow',
    description:
      'Organización del desarrollo mediante ramas, commits descriptivos y gestión controlada de cambios.',
    category: 'workflow',
    icon: GitBranch,
    tags: ['Git', 'Branches', 'Pull Requests'],
  },
  {
    id: 'dry',
    title: 'Principio DRY',
    description:
      'Reducción de duplicación mediante reutilización de lógica y abstracciones bien definidas.',
    category: 'principle',
    icon: Layers3,
    tags: ['Reutilización', 'Abstracción'],
  },
  {
    id: 'kiss',
    title: 'Principio KISS',
    description:
      'Preferencia por soluciones simples y comprensibles, evitando complejidad innecesaria.',
    category: 'principle',
    icon: Lightbulb,
    tags: ['Simplicidad', 'Claridad'],
  },
  {
    id: 'agile',
    title: 'Desarrollo ágil',
    description:
      'Organización incremental del trabajo mediante objetivos, iteraciones y retroalimentación continua.',
    category: 'methodology',
    icon: Workflow,
    tags: ['Scrum', 'Kanban', 'Iteraciones'],
  },
  {
    id: 'testing',
    title: 'Calidad y pruebas',
    description:
      'Validación del comportamiento del software para reducir errores y mejorar la confiabilidad.',
    category: 'practice',
    icon: CheckCircle2,
    tags: ['Testing', 'Validación', 'Calidad'],
  },
  {
    id: 'problem-solving',
    title: 'Resolución de problemas',
    description:
      'Análisis de requerimientos, identificación de causas y evaluación de soluciones técnicas.',
    category: 'workflow',
    icon: Target,
    tags: ['Análisis', 'Lógica', 'Optimización'],
  },
];

const categoryLabels: Record<MethodologyCategory, string> = {
  methodology: 'Metodología',
  principle: 'Principio',
  practice: 'Práctica',
  workflow: 'Flujo de trabajo',
};

export default function MethodologyCard({
  methodologies = defaultMethodologies,
  title = 'Metodologías y buenas prácticas',
  description = 'Principios y enfoques que guían mi forma de diseñar, desarrollar y mantener software.',
  showCategories = true,
  showTags = true,
  columns = 2,
  className = '',
}: MethodologyCardProps) {
  const containerClasses = [
    'methodology-card',
    `methodology-card--${columns}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={containerClasses}>
      <header className="methodology-card__header">
        <div>
          <span className="methodology-card__eyebrow">
            Ingeniería de software
          </span>

          <h3 className="methodology-card__section-title">
            {title}
          </h3>

          <p className="methodology-card__section-description">
            {description}
          </p>
        </div>
      </header>

      {methodologies.length > 0 ? (
        <div className="methodology-card__grid">
          {methodologies.map((methodology) => {
            const Icon = methodology.icon ?? Layers3;

            return (
              <article
                key={methodology.id}
                className={[
                  'methodology-card__item',
                  methodology.featured
                    ? 'methodology-card__item--featured'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="methodology-card__item-header">
                  <div className="methodology-card__icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  {showCategories && (
                    <span className="methodology-card__category">
                      {categoryLabels[methodology.category]}
                    </span>
                  )}
                </div>

                <div className="methodology-card__content">
                  <h4 className="methodology-card__title">
                    {methodology.title}
                  </h4>

                  <p className="methodology-card__description">
                    {methodology.description}
                  </p>
                </div>

                {showTags &&
                  methodology.tags &&
                  methodology.tags.length > 0 && (
                    <ul className="methodology-card__tags">
                      {methodology.tags.map((tag) => (
                        <li
                          key={tag}
                          className="methodology-card__tag"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
              </article>
            );
          })}
        </div>
      ) : (
        <p className="methodology-card__empty" role="status">
          No hay metodologías registradas.
        </p>
      )}
    </section>
  );
}

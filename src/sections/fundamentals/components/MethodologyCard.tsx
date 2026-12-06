
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers3,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

import './MethodologyCard.css';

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

const categoryColors: Record<MethodologyCategory, string> = {
  methodology: 'yellow',
  principle: 'green',
  practice: 'cyan',
  workflow: 'purple',
};

const categoryCodes: Record<MethodologyCategory, string> = {
  methodology: 'METH',
  principle: 'PRIN',
  practice: 'PRAC',
  workflow: 'FLOW',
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
  const featuredMethodology = methodologies.find(
    (methodology) => methodology.featured,
  );

  const regularMethodologies = methodologies.filter(
    (methodology) => !methodology.featured,
  );

  const containerClasses = [
    'methodology-card',
    `methodology-card--${columns}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderTags = (tags?: string[]) => {
    if (!showTags || !tags?.length) return null;

    return (
      <ul className="methodology-card__tags">
        {tags.map((tag) => (
          <li key={tag} className="methodology-card__tag">
            {tag}
          </li>
        ))}
      </ul>
    );
  };

  const renderMethodology = (
    methodology: Methodology,
    index: number,
    featured = false,
  ) => {
    const Icon = methodology.icon ?? Layers3;
    const accent = categoryColors[methodology.category];
    const code = categoryCodes[methodology.category];

    return (
      <article
        key={methodology.id}
        className={[
          'methodology-card__item',
          `methodology-card__item--${accent}`,
          featured ? 'methodology-card__item--featured' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ '--methodology-index': index } as React.CSSProperties}
      >
        <div className="methodology-card__item-top">
          <span className="methodology-card__item-code">
            {code}.{String(index + 1).padStart(2, '0')}
          </span>

          {showCategories && (
            <span className="methodology-card__category">
              {categoryLabels[methodology.category]}
            </span>
          )}
        </div>

        <div className="methodology-card__item-header">
          <div className="methodology-card__icon">
            <Icon size={featured ? 29 : 23} strokeWidth={1.8} />
          </div>

          {featured && (
            <span className="methodology-card__featured-label">
              <Sparkles size={13} />
              PRINCIPIO DESTACADO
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

        {renderTags(methodology.tags)}

        <div className="methodology-card__item-footer">
          <span>ENGINEERING PRACTICE</span>
          <ArrowUpRight size={18} />
        </div>

        <span className="methodology-card__watermark" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </article>
    );
  };

  return (
    <section className={containerClasses}>
      <header className="methodology-card__header">
        <div className="methodology-card__header-content">
          <div className="methodology-card__eyebrow">
            <span className="methodology-card__eyebrow-dot" />
            <span>ENGINEERING PLAYBOOK</span>
            <span className="methodology-card__eyebrow-divider">/</span>
            <span>04. PRINCIPLES</span>
          </div>

          <h3 className="methodology-card__section-title">
            {title}
            <span>.</span>
          </h3>

          <p className="methodology-card__section-description">
            {description}
          </p>
        </div>

        <div className="methodology-card__header-art" aria-hidden="true">
          <div className="methodology-card__art-ring" />
          <div className="methodology-card__art-center">
            <Workflow size={35} strokeWidth={1.5} />
          </div>
          <span className="methodology-card__art-plus">+</span>
          <span className="methodology-card__art-star">✳</span>
          <span className="methodology-card__art-label">
            THINK
            <br />
            BUILD
            <br />
            IMPROVE
          </span>
        </div>

        <div className="methodology-card__header-meta">
          <div>
            <strong>{String(methodologies.length).padStart(2, '0')}</strong>
            <span>PRINCIPIOS Y PRÁCTICAS</span>
          </div>

          <div className="methodology-card__header-line" />

          <span className="methodology-card__header-status">
            <span />
            DEVELOPMENT MINDSET
          </span>
        </div>
      </header>

      {methodologies.length > 0 ? (
        <>
          {featuredMethodology && (
            <div className="methodology-card__featured-section">
              <div className="methodology-card__section-label">
                <Sparkles size={15} />
                <span>FOUNDATION / CONCEPTO PRINCIPAL</span>
              </div>

              {renderMethodology(
                featuredMethodology,
                methodologies.indexOf(featuredMethodology),
                true,
              )}
            </div>
          )}

          <div className="methodology-card__collection-header">
            <div>
              <span>THE TOOLKIT</span>
              <h4>Otras prácticas de ingeniería</h4>
            </div>

            <span className="methodology-card__collection-count">
              {String(regularMethodologies.length).padStart(2, '0')} ITEMS
            </span>
          </div>

          <div className="methodology-card__grid">
            {regularMethodologies.map((methodology, index) =>
              renderMethodology(methodology, index + 1),
            )}
          </div>
        </>
      ) : (
        <p className="methodology-card__empty" role="status">
          No hay metodologías registradas.
        </p>
      )}

      <footer className="methodology-card__footer">
        <div className="methodology-card__footer-icon">
          <Lightbulb size={19} />
        </div>

        <div className="methodology-card__footer-copy">
          <strong>ENGINEERING MINDSET</strong>
          <span>THINK CLEARLY. BUILD BETTER.</span>
        </div>

        <div className="methodology-card__footer-line" />

        <span className="methodology-card__footer-symbol">
          {'{ }'}
        </span>
      </footer>
    </section>
  );
}


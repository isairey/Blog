
import {
  BookOpen,
  Braces,
  Brain,
  Code2,
  Database,
  GitBranch,
  Layers,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react';

export type FundamentalLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

export interface Fundamental {
  id: string;
  title: string;
  description: string;
  category?: string;
  level?: FundamentalLevel;
  icon?: LucideIcon;
  tags?: string[];
  featured?: boolean;
}

interface FundamentalCardProps {
  fundamental: Fundamental;
  showDescription?: boolean;
  showLevel?: boolean;
  showTags?: boolean;
  className?: string;
}

const levelLabels: Record<FundamentalLevel, string> = {
  beginner: 'Básico',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  expert: 'Experto',
};

const defaultIcons: LucideIcon[] = [
  Code2,
  Database,
  Braces,
  Layers,
  Brain,
  GitBranch,
  BookOpen,
  Lightbulb,
];

function getFallbackIcon(id: string): LucideIcon {
  const index = id
    .split('')
    .reduce((total, character) => total + character.charCodeAt(0), 0);

  return defaultIcons[index % defaultIcons.length];
}

export default function FundamentalCard({
  fundamental,
  showDescription = true,
  showLevel = false,
  showTags = true,
  className = '',
}: FundamentalCardProps) {
  const Icon = fundamental.icon ?? getFallbackIcon(fundamental.id);

  const cardClasses = [
    'fundamental-card',
    fundamental.featured ? 'fundamental-card--featured' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses}>
      <div className="fundamental-card__header">
        <div className="fundamental-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        {fundamental.category && (
          <span className="fundamental-card__category">
            {fundamental.category}
          </span>
        )}
      </div>

      <div className="fundamental-card__content">
        <h3 className="fundamental-card__title">
          {fundamental.title}
        </h3>

        {showDescription && (
          <p className="fundamental-card__description">
            {fundamental.description}
          </p>
        )}
      </div>

      {showTags && fundamental.tags && fundamental.tags.length > 0 && (
        <ul className="fundamental-card__tags" aria-label="Temas relacionados">
          {fundamental.tags.map((tag) => (
            <li key={tag} className="fundamental-card__tag">
              {tag}
            </li>
          ))}
        </ul>
      )}

      {showLevel && fundamental.level && (
        <div className="fundamental-card__level">
          <span className="fundamental-card__level-label">
            Nivel:
          </span>

          <span
            className={`fundamental-card__level-value fundamental-card__level-value--${fundamental.level}`}
          >
            {levelLabels[fundamental.level]}
          </span>
        </div>
      )}
    </article>
  );
}


import {
  ArrowUpRight,
  BookOpen,
  Braces,
  Brain,
  Code2,
  Database,
  GitBranch,
  Layers,
  Lightbulb,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

import './FundamentalCard.css';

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

const levelWidths: Record<FundamentalLevel, string> = {
  beginner: '25%',
  intermediate: '50%',
  advanced: '75%',
  expert: '100%',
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

const accentColors = [
  'green',
  'purple',
  'cyan',
  'yellow',
  'pink',
];

function getFallbackIcon(id: string): LucideIcon {
  const index = id
    .split('')
    .reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    );

  return defaultIcons[index % defaultIcons.length];
}

function getAccentColor(id: string): string {
  const index = id
    .split('')
    .reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    );

  return accentColors[index % accentColors.length];
}

export default function FundamentalCard({
  fundamental,
  showDescription = true,
  showLevel = false,
  showTags = true,
  className = '',
}: FundamentalCardProps) {
  const Icon = fundamental.icon ?? getFallbackIcon(fundamental.id);
  const accentColor = getAccentColor(fundamental.id);

  const cardClasses = [
    'fundamental-card',
    `fundamental-card--${accentColor}`,
    fundamental.featured ? 'fundamental-card--featured' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses}>
      {/* Accent strip */}
      <div className="fundamental-card__accent" />

      {/* Decorative elements */}
      <span
        className="fundamental-card__decoration"
        aria-hidden="true"
      >
        ✳
      </span>

      {/* Header */}
      <div className="fundamental-card__header">
        <div className="fundamental-card__icon" aria-hidden="true">
          <Icon size={25} strokeWidth={2} />
        </div>

        <div className="fundamental-card__header-meta">
          {fundamental.category && (
            <span className="fundamental-card__category">
              {fundamental.category}
            </span>
          )}

          {fundamental.featured && (
            <span className="fundamental-card__featured">
              <Sparkles size={11} />
              DESTACADO
            </span>
          )}
        </div>

        <span className="fundamental-card__number" aria-hidden="true">
          #{fundamental.id.slice(0, 3).toUpperCase()}
        </span>
      </div>

      {/* Content */}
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

      {/* Tags */}
      {showTags &&
        fundamental.tags &&
        fundamental.tags.length > 0 && (
          <ul
            className="fundamental-card__tags"
            aria-label="Temas relacionados"
          >
            {fundamental.tags.map((tag) => (
              <li key={tag} className="fundamental-card__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

      {/* Level */}
      {showLevel && fundamental.level && (
        <div className="fundamental-card__level">
          <div className="fundamental-card__level-heading">
            <span className="fundamental-card__level-label">
              Nivel de dominio
            </span>

            <span
              className={`fundamental-card__level-value fundamental-card__level-value--${fundamental.level}`}
            >
              {levelLabels[fundamental.level]}
            </span>
          </div>

          <div
            className="fundamental-card__level-track"
            role="progressbar"
            aria-label={`Nivel ${levelLabels[fundamental.level]}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={
              fundamental.level === 'beginner'
                ? 25
                : fundamental.level === 'intermediate'
                  ? 50
                  : fundamental.level === 'advanced'
                    ? 75
                    : 100
            }
          >
            <span
              className={`fundamental-card__level-progress fundamental-card__level-progress--${fundamental.level}`}
              style={{ width: levelWidths[fundamental.level] }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="fundamental-card__footer">
        <span>FUNDAMENTOS</span>

        <span className="fundamental-card__footer-icon">
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </span>
      </div>
    </article>
  );
}

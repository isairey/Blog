
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Sparkles,
  Star,
} from 'lucide-react';

import type { CSSProperties } from 'react';
import type { StackCategoryType } from './StackCategory';

import TechnologyIcon from './TechnologyIcon';
//import type { Technology } from './TechnologyCard.types';

import './TechnologyCard.css';

export type TechnologyLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

export interface Technology {
  id: string;
  name: string;
  category: StackCategoryType;
  description?: string;
  level?: TechnologyLevel;
  icon?: React.ReactNode;
  iconUrl?: string;
  websiteUrl?: string;
  featured?: boolean;
  verified?: boolean;
}

interface TechnologyCardProps {
  technology: Technology;
  showDescription?: boolean;
  showLevel?: boolean;
  showCategory?: boolean;
  showWebsiteLink?: boolean;
  className?: string;
}

const levelLabels: Record<TechnologyLevel, string> = {
  beginner: 'Básico',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  expert: 'Experto',
};

const levelPercentages: Record<TechnologyLevel, number> = {
  beginner: 25,
  intermediate: 50,
  advanced: 75,
  expert: 100,
};

const categoryLabels: Record<StackCategoryType, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Bases de datos',
  devops: 'DevOps',
  ai: 'Inteligencia artificial',
  other: 'Otros',
};

const categoryColors: Record<StackCategoryType, string> = {
  frontend: '#B2E85A',
  backend: '#A788F6',
  database: '#69DDF3',
  devops: '#F2C75C',
  ai: '#F77F98',
  other: '#ECECEC',
};

function TechnologyCard({
  technology,
  showDescription = true,
  showLevel = false,
  showCategory = true,
  showWebsiteLink = true,
  className = '',
}: TechnologyCardProps) {
  const {
    id,
    name,
    category,
    description,
    level,
    icon,
    iconUrl,
    websiteUrl,
    featured = false,
    verified = false,
  } = technology;

  const categoryColor = categoryColors[category];

  const cardStyle = {
    '--technology-color': categoryColor,
  } as CSSProperties;

  return (
    <article
      className={[
        'technology-card',
        `technology-card--${category}`,
        featured ? 'technology-card--featured' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={cardStyle}
      aria-labelledby={`technology-${id}`}
    >
      <div className="technology-card__accent" />

      <div className="technology-card__top">
        <div className="technology-card__icon">
          <TechnologyIcon
            name={name}
            icon={icon}
            iconUrl={iconUrl}
            size="large"
          />
        </div>

        <div className="technology-card__indicators">
          {featured && (
            <span
              className="technology-card__featured"
              title="Tecnología destacada"
            >
              <Star size={13} fill="currentColor" />
              Destacada
            </span>
          )}

          {verified && (
            <span
              className="technology-card__verified"
              title="Tecnología verificada"
            >
              <CheckCircle2 size={17} />
            </span>
          )}
        </div>
      </div>

      <div className="technology-card__content">
        <div className="technology-card__heading">
          <h4
            id={`technology-${id}`}
            className="technology-card__name"
          >
            {name}
          </h4>

          {showCategory && (
            <span className="technology-card__category">
              {categoryLabels[category]}
            </span>
          )}
        </div>

        {showDescription && description && (
          <p className="technology-card__description">
            {description}
          </p>
        )}

        {showLevel && level && (
          <div className="technology-card__level">
            <div className="technology-card__level-header">
              <span>Dominio</span>

              <strong
                className={`technology-card__level-value technology-card__level-value--${level}`}
              >
                {levelLabels[level]}
              </strong>
            </div>

            <div
              className="technology-card__level-track"
              role="progressbar"
              aria-label={`Nivel de dominio de ${name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={levelPercentages[level]}
            >
              <span
                className="technology-card__level-fill"
                style={{
                  width: `${levelPercentages[level]}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="technology-card__footer">
        <span className="technology-card__footer-label">
          <Code2 size={14} />
          Tecnología
        </span>

        {showWebsiteLink && websiteUrl ? (
          <a
            href={websiteUrl}
            className="technology-card__link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar sitio oficial de ${name}`}
          >
            <span>Explorar</span>
            <ArrowUpRight size={17} />
          </a>
        ) : (
          <span className="technology-card__footer-decoration">
            <Sparkles size={16} />
          </span>
        )}
      </div>
    </article>
  );
}

export default TechnologyCard;


import {
  ArrowUpRight,
  CheckCircle2,
  Code2,

} from 'lucide-react';

import type { ReactNode } from 'react';
import type { StackCategoryType } from './StackCategory';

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
  icon?: ReactNode;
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

const categoryLabels: Record<StackCategoryType, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Bases de datos',
  devops: 'DevOps',
  ai: 'Inteligencia artificial',
  other: 'Otros',
};

function TechnologyCard({
  technology,
  showDescription = true,
  showLevel = false,
  showCategory = false,
  showWebsiteLink = true,
  className = '',
}: TechnologyCardProps) {
  const {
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

  return (
    <article
      className={[
        'technology-card',
        featured ? 'technology-card--featured' : '',
        `technology-card--${category}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-labelledby={`technology-${technology.id}`}
    >
      <div className="technology-card__header">
        <div className="technology-card__icon">
          {iconUrl ? (
            <img
              src={iconUrl}
              alt=""
              loading="lazy"
              width={36}
              height={36}
            />
          ) : icon ? (
            icon
          ) : (
            <Code2 size={30} strokeWidth={1.7} aria-hidden="true" />
          )}
        </div>

        <div className="technology-card__indicators">
          {featured && (
            <span
              className="technology-card__featured"
              title="Tecnología destacada"
            >
              Destacada
            </span>
          )}

          {verified && (
            <CheckCircle2
              className="technology-card__verified"
              size={17}
              aria-label="Tecnología verificada"
            />
          )}
        </div>
      </div>

      <div className="technology-card__content">
        <h4
          id={`technology-${technology.id}`}
          className="technology-card__name"
        >
          {name}
        </h4>

        {showCategory && (
          <span className="technology-card__category">
            {categoryLabels[category]}
          </span>
        )}

        {showDescription && description && (
          <p className="technology-card__description">
            {description}
          </p>
        )}

        {showLevel && level && (
          <div className="technology-card__level">
            <span className="technology-card__level-label">
              Nivel:
            </span>

            <span
              className={`technology-card__level-value technology-card__level-value--${level}`}
            >
              {levelLabels[level]}
            </span>
          </div>
        )}
      </div>

      {showWebsiteLink && websiteUrl && (
        <a
          href={websiteUrl}
          className="technology-card__link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar sitio oficial de ${name}`}
        >
          <span>Web oficial</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

export default TechnologyCard;


import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

export interface Experience {
  id: string;
  company: string;
  position: string;
  employmentType?: string;
  startDate: string;
  endDate?: string;
  location?: string;
  description: string;
  responsibilities?: string[];
  technologies?: string[];
  current?: boolean;
  companyUrl?: string;
}

interface ExperienceCardProps {
  experience: Experience;
  showResponsibilities?: boolean;
  showTechnologies?: boolean;
  showCompanyIcon?: boolean;
  className?: string;
}

function ExperienceCard({
  experience,
  showResponsibilities = true,
  showTechnologies = true,
  showCompanyIcon = true,
  className = '',
}: ExperienceCardProps) {
  const {
    company,
    position,
    employmentType,
    startDate,
    endDate,
    location,
    description,
    responsibilities = [],
    technologies = [],
    current = false,
    companyUrl,
  } = experience;

  const companyContent = (
    <span className="experience-card__company">
      {company}
    </span>
  );

  return (
    <article className={`experience-card ${className}`.trim()}>
      <header className="experience-card__header">
        <div className="experience-card__identity">
          {showCompanyIcon && (
            <div className="experience-card__icon">
              <BriefcaseBusiness
                size={21}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>
          )}

          <div className="experience-card__company-info">
            {companyUrl ? (
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="experience-card__company-link"
              >
                {companyContent}
              </a>
            ) : (
              companyContent
            )}

            {employmentType && (
              <span className="experience-card__employment-type">
                {employmentType}
              </span>
            )}
          </div>
        </div>

        {current && (
          <span className="experience-card__status">
            <span className="experience-card__status-dot" />
            Actual
          </span>
        )}
      </header>

      <div className="experience-card__content">
        <h3 className="experience-card__position">
          {position}
        </h3>

        <div className="experience-card__metadata">
          <span className="experience-card__date">
            <CalendarDays size={15} aria-hidden="true" />
            {startDate} — {current ? 'Actualidad' : endDate || 'Sin especificar'}
          </span>

          {location && (
            <span className="experience-card__location">
              <MapPin size={15} aria-hidden="true" />
              {location}
            </span>
          )}
        </div>

        <p className="experience-card__description">
          {description}
        </p>

        {showResponsibilities && responsibilities.length > 0 && (
          <div className="experience-card__responsibilities">
            <h4>Responsabilidades</h4>

            <ul>
              {responsibilities.map((responsibility, index) => (
                <li key={`${experience.id}-responsibility-${index}`}>
                  <CheckCircle2
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {showTechnologies && technologies.length > 0 && (
          <div className="experience-card__technologies">
            <h4>Tecnologías utilizadas</h4>

            <ul>
              {technologies.map((technology) => (
                <li key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

export default ExperienceCard;

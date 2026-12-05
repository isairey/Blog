
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
  ArrowUpRight,
} from 'lucide-react';

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  location?: string;
  description?: string;
  highlights?: string[];
  institutionUrl?: string;
}

interface EducationCardProps {
  education?: Education;
  showHighlights?: boolean;
  showInstitutionIcon?: boolean;
  className?: string;
}

const defaultEducation: Education = {
  id: 'isc-it-tlaxiaco',
  institution: 'Instituto Tecnológico de Tlaxiaco',
  degree: 'Ingeniería en Sistemas Computacionales',
  field: 'Tecnologías de la información y desarrollo de software',
  location: 'Tlaxiaco, Oaxaca, México',
  status: 'Proceso de titulación',
  description:
    'Formación enfocada en el análisis, diseño, desarrollo e implementación de soluciones de software, así como en la administración de sistemas, bases de datos y tecnologías de información.',
  highlights: [
    'Desarrollo de aplicaciones y sistemas informáticos.',
    'Diseño y administración de bases de datos.',
    'Programación orientada a objetos y estructuras de datos.',
    'Ingeniería de software y arquitectura de aplicaciones.',
    'Participación en competencias de robótica y desarrollo tecnológico.',
  ],
};

function EducationCard({
  education = defaultEducation,
  showHighlights = true,
  showInstitutionIcon = true,
  className = '',
}: EducationCardProps) {
  const {
    institution,
    degree,
    field,
    startDate,
    endDate,
    status,
    location,
    description,
    highlights = [],
    institutionUrl,
  } = education;

  const period = [startDate, endDate]
    .filter(Boolean)
    .join(' — ');

  return (
    <article
      className={`education-card ${className}`.trim()}
      aria-labelledby={`education-${education.id}`}
    >
      <div className="education-card__header">
        {showInstitutionIcon && (
          <div className="education-card__icon" aria-hidden="true">
            <GraduationCap size={25} strokeWidth={1.8} />
          </div>
        )}

        <div className="education-card__heading">
          {institutionUrl ? (
            <a
              href={institutionUrl}
              className="education-card__institution"
              target="_blank"
              rel="noopener noreferrer"
            >
              {institution}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <h4
              id={`education-${education.id}`}
              className="education-card__institution"
            >
              {institution}
            </h4>
          )}

          <h5 className="education-card__degree">
            {degree}
          </h5>

          {field && (
            <p className="education-card__field">
              {field}
            </p>
          )}
        </div>

        {status && (
          <span className="education-card__status">
            {status}
          </span>
        )}
      </div>

      <div className="education-card__metadata">
        {period && (
          <span className="education-card__metadata-item">
            <CalendarDays size={15} aria-hidden="true" />
            {period}
          </span>
        )}

        {location && (
          <span className="education-card__metadata-item">
            <MapPin size={15} aria-hidden="true" />
            {location}
          </span>
        )}
      </div>

      {description && (
        <p className="education-card__description">
          {description}
        </p>
      )}

      {showHighlights && highlights.length > 0 && (
        <div className="education-card__highlights">
          <h6 className="education-card__highlights-title">
            <BookOpen size={16} aria-hidden="true" />
            Formación y conocimientos
          </h6>

          <ul className="education-card__list">
            {highlights.map((highlight, index) => (
              <li key={`${education.id}-highlight-${index}`}>
                <Award size={15} aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default EducationCard;

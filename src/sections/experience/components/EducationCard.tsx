
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
  ArrowUpRight,
  Code2,
  Database,
  BrainCircuit,
  Trophy,
  Check,
  FileBadge,
  Sparkles,
} from 'lucide-react';

import './EducationCard.css';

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
  field: 'Especialidad en Desarrollo de Software',
  startDate: '2021',
  endDate: '2025',
  location: 'Tlaxiaco, Oaxaca, México',
  status: 'EGRESADO / TITULADO',
  description:
    'Formación profesional enfocada en el análisis, diseño y desarrollo de soluciones tecnológicas. Durante esta etapa consolidé conocimientos en ingeniería de software, programación, bases de datos y arquitectura de sistemas, combinando fundamentos académicos con experiencias prácticas de desarrollo.',
  highlights: [
    'Desarrollo de aplicaciones y sistemas informáticos.',
    'Programación orientada a objetos y estructuras de datos.',
    'Diseño, modelado y administración de bases de datos.',
    'Ingeniería de software y arquitectura de aplicaciones.',
    'Desarrollo de software y tecnologías de información.',
  ],
};

const academicAreas = [
  {
    icon: Code2,
    label: 'Desarrollo',
    description: 'Programación y software',
  },
  {
    icon: Database,
    label: 'Bases de datos',
    description: 'Modelado y gestión',
  },
  {
    icon: BrainCircuit,
    label: 'Tecnología',
    description: 'Análisis y resolución',
  },
  {
    icon: Trophy,
    label: 'Robótica',
    description: 'Competencias técnicas',
  },
];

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

  const institutionHeading = institutionUrl ? (
    <a
      href={institutionUrl}
      className="education-card__institution"
      target="_blank"
      rel="noopener noreferrer"
    >
      {institution}
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  ) : (
    <h4
      id={`education-${education.id}`}
      className="education-card__institution"
    >
      {institution}
    </h4>
  );

  return (
    <article
      className={`education-card ${className}`.trim()}
      aria-labelledby={`education-${education.id}`}
    >
      {/* Top editorial strip */}
      <div className="education-card__topbar">
        <div className="education-card__topbar-label">
          <span className="education-card__topbar-dot" />
          ACADEMIC BACKGROUND
        </div>

        <span>EDU / 01</span>
      </div>

      {/* Main academic header */}
      <header className="education-card__header">
        <div className="education-card__visual">
          {showInstitutionIcon && (
            <div className="education-card__icon">
              <GraduationCap size={39} strokeWidth={1.6} />
            </div>
          )}

          <span className="education-card__visual-caption">
            KNOWLEDGE
          </span>

          <span className="education-card__visual-symbol">
            ✳
          </span>
        </div>

        <div className="education-card__heading">
          <div className="education-card__institution-label">
            INSTITUCIÓN ACADÉMICA
          </div>

          {institutionHeading}

          <h5 className="education-card__degree">
            {degree}
          </h5>

          {field && (
            <p className="education-card__field">
              {field}
            </p>
          )}

          {status && (
            <span className="education-card__status">
              <Check size={13} />
              {status}
            </span>
          )}
        </div>
      </header>

      {/* Academic metadata */}
      <div className="education-card__metadata">
        {period && (
          <div className="education-card__metadata-item">
            <CalendarDays size={17} />
            <div>
              <span>PERIODO ACADÉMICO</span>
              <strong>{period}</strong>
            </div>
          </div>
        )}

        {location && (
          <div className="education-card__metadata-item">
            <MapPin size={17} />
            <div>
              <span>UBICACIÓN</span>
              <strong>{location}</strong>
            </div>
          </div>
        )}
      </div>

      {/* Description */}
      {description && (
        <section className="education-card__overview">
          <div className="education-card__section-heading">
            <span>01</span>
            <h6>Mi formación</h6>
          </div>

          <p>{description}</p>
        </section>
      )}

      {/* Academic areas */}
      <section className="education-card__areas">
        <div className="education-card__section-heading">
          <span>02</span>
          <h6>Áreas de formación</h6>
        </div>

        <div className="education-card__areas-grid">
          {academicAreas.map((area) => {
            const AreaIcon = area.icon;

            return (
              <div
                className="education-card__area"
                key={area.label}
              >
                <div className="education-card__area-icon">
                  <AreaIcon size={19} />
                </div>

                <div>
                  <strong>{area.label}</strong>
                  <span>{area.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Highlights */}
      {showHighlights && highlights.length > 0 && (
        <section className="education-card__highlights">
          <div className="education-card__section-heading">
            <span>03</span>
            <h6>Conocimientos adquiridos</h6>
          </div>

          <ul className="education-card__list">
            {highlights.map((highlight, index) => (
              <li key={`${education.id}-highlight-${index}`}>
                <span className="education-card__list-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{highlight}</span>

                <Check size={15} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bottom note */}
      <footer className="education-card__footer">
        <div className="education-card__footer-brand">
          <FileBadge size={18} />
          <span>FORMACIÓN PROFESIONAL</span>
        </div>

        <div className="education-card__footer-message">
          <Sparkles size={15} />
          <span>Aprender para construir</span>
        </div>

        <Award size={21} className="education-card__footer-award" />
      </footer>
    </article>
  );
}

export default EducationCard;


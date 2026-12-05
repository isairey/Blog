
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType?: string;
  startDate: string;
  endDate: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

interface ExperienceTimelineProps {
  experiences?: ExperienceItem[];
  title?: string;
  className?: string;
}

const defaultExperiences: ExperienceItem[] = [
  {
    id: 'studio-mantis',
    company: 'Studio Mantis',
    position: 'Backend Developer | Lead Engineer',
    employmentType: 'Experiencia profesional',
    startDate: 'Agosto 2025',
    endDate: 'Diciembre 2025',
    location: 'México',
    description:
      'Participación en el desarrollo de un sistema ERP en producción, trabajando en el diseño e implementación de soluciones backend y gestión de datos.',
    responsibilities: [
      'Desarrollo de servicios backend utilizando Java 17 y Spring Boot.',
      'Diseño y administración de bases de datos PostgreSQL con normalización hasta tercera forma normal (3NF).',
      'Participación en la organización y desarrollo de la arquitectura del sistema.',
      'Uso de Docker para apoyar los procesos de desarrollo y despliegue.',
    ],
    technologies: [
      'Java 17',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
    ],
  },
];

function ExperienceTimeline({
  experiences = defaultExperiences,
  title,
  className = '',
}: ExperienceTimelineProps) {
  const sortedExperiences = [...experiences].reverse();

  if (sortedExperiences.length === 0) {
    return (
      <div
        className={`experience-timeline experience-timeline--empty ${className}`.trim()}
        role="status"
      >
        <p>No hay experiencias profesionales disponibles.</p>
      </div>
    );
  }

  return (
    <div className={`experience-timeline ${className}`.trim()}>
      {title && (
        <h4 className="experience-timeline__title">
          {title}
        </h4>
      )}

      <div className="experience-timeline__list">
        {sortedExperiences.map((experience) => (
          <article
            key={experience.id}
            className="experience-timeline__item"
          >
            <div className="experience-timeline__marker">
              <span className="experience-timeline__dot" />
            </div>

            <div className="experience-timeline__card">
              <header className="experience-timeline__header">
                <div className="experience-timeline__company-info">
                  <div className="experience-timeline__icon">
                    <BriefcaseBusiness
                      size={21}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="experience-timeline__company">
                      {experience.company}
                    </h3>

                    {experience.employmentType && (
                      <span className="experience-timeline__type">
                        {experience.employmentType}
                      </span>
                    )}
                  </div>
                </div>

                {experience.current && (
                  <span className="experience-timeline__current">
                    Actual
                  </span>
                )}
              </header>

              <div className="experience-timeline__body">
                <h4 className="experience-timeline__position">
                  {experience.position}
                </h4>

                <div className="experience-timeline__metadata">
                  <span>
                    <CalendarDays
                      size={15}
                      aria-hidden="true"
                    />
                    {experience.startDate} —{' '}
                    {experience.current
                      ? 'Actualidad'
                      : experience.endDate}
                  </span>

                  {experience.location && (
                    <span>
                      <MapPin
                        size={15}
                        aria-hidden="true"
                      />
                      {experience.location}
                    </span>
                  )}
                </div>

                <p className="experience-timeline__description">
                  {experience.description}
                </p>

                <div className="experience-timeline__responsibilities">
                  <h5>Responsabilidades y contribuciones</h5>

                  <ul>
                    {experience.responsibilities.map(
                      (responsibility, index) => (
                        <li key={`${experience.id}-task-${index}`}>
                          {responsibility}
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                {experience.technologies.length > 0 && (
                  <div className="experience-timeline__technologies">
                    <h5>Tecnologías</h5>

                    <ul>
                      {experience.technologies.map((technology) => (
                        <li key={technology}>
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <footer className="experience-timeline__footer">
                <span>{experience.company}</span>

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              </footer>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExperienceTimeline;


import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Check,
  Database,
  Server,
  Container,
  Layers3,
  Code2,
  Workflow,
  ShieldCheck,
  Terminal,
  Activity,
  Building2,
  GitBranch,
} from 'lucide-react';

import './ExperienceTimeline.css';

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
  achievements?: {
    value: string;
    label: string;
  }[];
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
    position: 'Backend Developer',
    employmentType: 'Lead Engineer',
    startDate: 'Agosto 2025',
    endDate: 'Diciembre 2025',
    location: 'México',
    description:
      'Lideré la arquitectura y el desarrollo backend de un ERP en producción, centralizando operaciones administrativas, gestión de personal y reportes financieros. Una solución diseñada para sustituir procesos manuales y mejorar la organización de la información empresarial.',
    responsibilities: [
      'Liderazgo en la arquitectura backend y estructuración de los módulos del ERP.',
      'Desarrollo de servicios REST con Java 17 y Spring Boot.',
      'Diseño de un modelo relacional PostgreSQL normalizado hasta tercera forma normal (3NF).',
      'Configuración de Docker para mantener consistencia entre desarrollo y producción.',
      'Centralización de operaciones administrativas, personal y reportes financieros.',
    ],
    technologies: [
      'Java 17',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
      'REST API',
    ],
    achievements: [
      {
        value: '100%',
        label: 'Hojas manuales sustituidas',
      },
      {
        value: '3NF',
        label: 'Modelo relacional',
      },
      {
        value: '01',
        label: 'ERP en producción',
      },
    ],
  },
];

const technologyIcons: Record<string, typeof Code2> = {
  'Java 17': Code2,
  'Spring Boot': Server,
  PostgreSQL: Database,
  Docker: Container,
  'REST API': Workflow,
};

function ExperienceTimeline({
  experiences = defaultExperiences,
  title,
  className = '',
}: ExperienceTimelineProps) {
  const sortedExperiences = [...experiences].reverse();

  if (!sortedExperiences.length) {
    return (
      <div className="experience-timeline experience-timeline--empty">
        <p>No hay experiencias profesionales disponibles.</p>
      </div>
    );
  }

  return (
    <div className={`experience-timeline ${className}`.trim()}>
      {title && (
        <h4 className="experience-timeline__title">{title}</h4>
      )}

      <div className="experience-timeline__list">
        {sortedExperiences.map((experience, index) => (
          <article
            key={experience.id}
            className="experience-timeline__item"
          >
            {/* Timeline rail */}
            <div className="experience-timeline__rail">
              <span className="experience-timeline__rail-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="experience-timeline__rail-line" />

              <span className="experience-timeline__rail-dot" />
            </div>

            {/* Experience Card */}
            <div className="experience-timeline__card">

              {/* TOP COLOR STRIP */}
              <div className="experience-timeline__top-strip">
                <span>PROFESSIONAL EXPERIENCE</span>
                <span>CAREER / {String(index + 1).padStart(2, '0')}</span>
              </div>

              {/* HERO HEADER */}
              <header className="experience-timeline__header">
                <div className="experience-timeline__header-main">

                  <div className="experience-timeline__company-mark">
                    <Building2 size={27} strokeWidth={1.8} />
                    <span className="experience-timeline__company-mark-index">
                      01
                    </span>
                  </div>

                  <div className="experience-timeline__identity">
                    <span className="experience-timeline__type">
                      {experience.employmentType}
                    </span>

                    <h3 className="experience-timeline__company">
                      {experience.company}
                    </h3>

                    <h4 className="experience-timeline__position">
                      {experience.position}
                    </h4>
                  </div>

                </div>

                <div className="experience-timeline__header-aside">
                  <span className="experience-timeline__status">
                    <span className="experience-timeline__status-dot" />
                    {experience.current ? 'CURRENT ROLE' : 'COMPLETED'}
                  </span>

                  <span className="experience-timeline__header-symbol">
                    ✳
                  </span>
                </div>
              </header>

              {/* META BAR */}
              <div className="experience-timeline__meta">
                <span>
                  <CalendarDays size={15} />
                  {experience.startDate} —{' '}
                  {experience.current ? 'Actualidad' : experience.endDate}
                </span>

                {experience.location && (
                  <span>
                    <MapPin size={15} />
                    {experience.location}
                  </span>
                )}

                <span>
                  <BriefcaseBusiness size={15} />
                  Experiencia profesional
                </span>
              </div>

              {/* INTRODUCTION */}
              <div className="experience-timeline__intro">
                <div className="experience-timeline__intro-label">
                  <span>01</span>
                  <span>OVERVIEW</span>
                </div>

                <p>{experience.description}</p>
              </div>

              {/* IMPACT METRICS */}
              {experience.achievements &&
                experience.achievements.length > 0 && (
                  <section className="experience-timeline__impact">
                    <div className="experience-timeline__section-label">
                      <span>02 / IMPACTO</span>
                      <span>RESULTADOS DESTACADOS</span>
                    </div>

                    <div className="experience-timeline__metrics">
                      {experience.achievements.map(
                        (achievement, metricIndex) => (
                          <div
                            className={`experience-timeline__metric experience-timeline__metric--${metricIndex + 1}`}
                            key={achievement.label}
                          >
                            <span className="experience-timeline__metric-index">
                              0{metricIndex + 1}
                            </span>

                            <strong>{achievement.value}</strong>

                            <span>{achievement.label}</span>
                          </div>
                        ),
                      )}
                    </div>
                  </section>
                )}

              {/* MAIN CONTENT GRID */}
              <div className="experience-timeline__content">

                {/* Responsibilities */}
                <section className="experience-timeline__responsibilities">
                  <div className="experience-timeline__section-heading">
                    <div className="experience-timeline__section-icon">
                      <Check size={18} />
                    </div>

                    <div>
                      <span>03 / CONTRIBUTIONS</span>
                      <h5>Responsabilidades</h5>
                    </div>
                  </div>

                  <ul>
                    {experience.responsibilities.map(
                      (responsibility, responsibilityIndex) => (
                        <li key={`${experience.id}-${responsibilityIndex}`}>
                          <span className="experience-timeline__task-number">
                            {String(responsibilityIndex + 1).padStart(2, '0')}
                          </span>

                          <span>{responsibility}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </section>

                {/* Technologies */}
                <section className="experience-timeline__stack">
                  <div className="experience-timeline__section-heading">
                    <div className="experience-timeline__section-icon experience-timeline__section-icon--purple">
                      <Terminal size={18} />
                    </div>

                    <div>
                      <span>04 / TECHNOLOGIES</span>
                      <h5>Stack tecnológico</h5>
                    </div>
                  </div>

                  <div className="experience-timeline__stack-list">
                    {experience.technologies.map((technology) => {
                      const TechnologyIcon =
                        technologyIcons[technology] ?? Code2;

                      return (
                        <div
                          className="experience-timeline__stack-item"
                          key={technology}
                        >
                          <TechnologyIcon size={17} />

                          <span>{technology}</span>

                          <ArrowUpRight size={13} />
                        </div>
                      );
                    })}
                  </div>

                  <div className="experience-timeline__stack-note">
                    <Activity size={15} />
                    <span>TECH STACK UTILIZADO EN PRODUCCIÓN</span>
                  </div>
                </section>
              </div>

              {/* ARCHITECTURE PANEL */}
              <section className="experience-timeline__architecture">
                <div className="experience-timeline__architecture-header">
                  <div>
                    <span>05 / SYSTEM DESIGN</span>
                    <h5>Arquitectura y desarrollo</h5>
                  </div>

                  <GitBranch size={21} />
                </div>

                <div className="experience-timeline__architecture-flow">
                  <div className="experience-timeline__architecture-node">
                    <div className="experience-timeline__architecture-node-icon">
                      <Code2 size={19} />
                    </div>
                    <span>BACKEND</span>
                    <strong>Java 17</strong>
                  </div>

                  <span className="experience-timeline__architecture-connector" />

                  <div className="experience-timeline__architecture-node">
                    <div className="experience-timeline__architecture-node-icon">
                      <Server size={19} />
                    </div>
                    <span>FRAMEWORK</span>
                    <strong>Spring Boot</strong>
                  </div>

                  <span className="experience-timeline__architecture-connector" />

                  <div className="experience-timeline__architecture-node">
                    <div className="experience-timeline__architecture-node-icon">
                      <Database size={19} />
                    </div>
                    <span>DATABASE</span>
                    <strong>PostgreSQL</strong>
                  </div>

                  <span className="experience-timeline__architecture-connector" />

                  <div className="experience-timeline__architecture-node">
                    <div className="experience-timeline__architecture-node-icon">
                      <Container size={19} />
                    </div>
                    <span>DEPLOYMENT</span>
                    <strong>Docker</strong>
                  </div>
                </div>

                <div className="experience-timeline__architecture-footer">
                  <ShieldCheck size={15} />
                  <span>
                    Entornos de desarrollo y producción con configuración
                    consistente.
                  </span>
                  <Layers3 size={16} />
                </div>
              </section>

              {/* FOOTER */}
              <footer className="experience-timeline__footer">
                <div className="experience-timeline__footer-brand">
                  <span className="experience-timeline__footer-symbol">
                    <BriefcaseBusiness size={15} />
                  </span>

                  <span>{experience.company}</span>
                </div>

                <span className="experience-timeline__footer-caption">
                  EXPERIENCE / {experience.id.toUpperCase()}
                </span>

                <ArrowUpRight size={19} />
              </footer>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExperienceTimeline;

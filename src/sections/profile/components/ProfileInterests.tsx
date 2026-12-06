
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Eye,
  Layers3,
  Rocket,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

interface ProfileInterest {
  id: string;
  title: string;
  description: string;
  icon: typeof BrainCircuit;
  technologies?: string[];
}

interface ProfileInterestsProps {
  interests?: ProfileInterest[];
  title?: string;
  description?: string;
  className?: string;
}

const defaultInterests: ProfileInterest[] = [
  {
    id: 'artificial-intelligence',
    title: 'Inteligencia Artificial',
    description:
      'Exploración de modelos inteligentes y soluciones basadas en aprendizaje automático.',
    icon: BrainCircuit,
    technologies: ['Machine Learning', 'Deep Learning', 'IA'],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    description:
      'Desarrollo de sistemas capaces de analizar imágenes y comprender información visual.',
    icon: Eye,
    technologies: ['OpenCV', 'Visión artificial', 'Python'],
  },
  {
    id: 'full-stack',
    title: 'Desarrollo Full Stack',
    description:
      'Construcción de aplicaciones completas, desde interfaces hasta servicios backend.',
    icon: Code2,
    technologies: ['React', 'TypeScript', 'Spring Boot'],
  },
  {
    id: 'software-architecture',
    title: 'Arquitectura de Software',
    description:
      'Diseño de sistemas mantenibles, escalables y organizados mediante buenas prácticas.',
    icon: Layers3,
    technologies: ['Clean Architecture', 'REST APIs', 'Microservicios'],
  },
  {
    id: 'databases',
    title: 'Bases de Datos',
    description:
      'Modelado, administración y optimización de estructuras de almacenamiento de información.',
    icon: Database,
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'robotics',
    title: 'Robótica',
    description:
      'Integración de software, electrónica y sistemas de control para resolver desafíos físicos.',
    icon: Cpu,
    technologies: ['Sistemas embebidos', 'Sensores', 'Control'],
  },
  {
    id: 'cybersecurity',
    title: 'Seguridad Informática',
    description:
      'Interés en autenticación, autorización y protección de aplicaciones y servicios.',
    icon: ShieldCheck,
    technologies: ['JWT', 'OAuth 2.0', 'Seguridad API'],
  },
  {
    id: 'innovation',
    title: 'Innovación Tecnológica',
    description:
      'Investigación y experimentación con herramientas para transformar ideas en productos.',
    icon: Rocket,
    technologies: ['Investigación', 'Prototipado', 'Experimentación'],
  },
];

function ProfileInterests({
  interests = defaultInterests,
  title = 'Áreas de interés',
  description = 'Estas son algunas de las disciplinas y tecnologías que despiertan mi curiosidad y motivan mi aprendizaje continuo.',
  className = '',
}: ProfileInterestsProps) {
  return (
    <section
      className={`profile-interests ${className}`.trim()}
      aria-labelledby="profile-interests-title"
    >
      <div className="profile-interests__header">
        <div className="profile-interests__eyebrow">
          <Sparkles size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Exploración y aprendizaje</span>
          <span className="profile-interests__index">05 / 05</span>
        </div>

        <h3 id="profile-interests-title" className="profile-interests__title">
          {title}<span className="profile-interests__title-dot">.</span>
        </h3>

        <p className="profile-interests__description">
          {description}
        </p>
      </div>

      <div className="profile-interests__grid">
        {interests.map((interest, index) => {
          const Icon = interest.icon;

          return (
            <article
              key={interest.id}
              className={`profile-interests__card profile-interests__card--${index % 4}`}
            >
              <div className="profile-interests__card-top">
                <div className="profile-interests__icon">
                  <Icon size={23} strokeWidth={2} aria-hidden="true" />
                </div>

                <span className="profile-interests__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="profile-interests__content">
                <h4>{interest.title}</h4>
                <p>{interest.description}</p>
              </div>

              {interest.technologies && interest.technologies.length > 0 && (
                <ul
                  className="profile-interests__technologies"
                  aria-label={`Tecnologías relacionadas con ${interest.title}`}
                >
                  {interest.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              )}

              <ArrowUpRight
                className="profile-interests__arrow"
                size={20}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProfileInterests;

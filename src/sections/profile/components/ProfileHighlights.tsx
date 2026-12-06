
import {
  Trophy,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  ArrowUpRight,
  Star,
} from 'lucide-react';

interface ProfileHighlight {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: typeof Trophy;
  value?: string;
}

interface ProfileHighlightsProps {
  highlights?: ProfileHighlight[];
  title?: string;
  description?: string;
  className?: string;
}

const defaultHighlights: ProfileHighlight[] = [
  {
    id: 'professional-experience',
    title: 'Experiencia profesional',
    description:
      'Participación como Backend Developer y Lead Engineer en el desarrollo de un ERP en producción.',
    category: 'Experiencia',
    icon: BriefcaseBusiness,
    value: 'Studio Mantis',
  },
  {
    id: 'robotics-robomatrix',
    title: 'Robomatrix Continental',
    description:
      'Primer lugar en la categoría Seguidor de Línea Master.',
    category: 'Robótica',
    icon: Trophy,
    value: '1.er lugar',
  },
  {
    id: 'robotics-roboduca',
    title: 'RoboDuca',
    description:
      'Primer y segundo lugar en Minisumo, además de primer lugar en Seguidor de Línea.',
    category: 'Robótica',
    icon: Trophy,
    value: '3 reconocimientos',
  },
  {
    id: 'robotics-robochallenge',
    title: 'RoboChallenge',
    description:
      'Tercer lugar en Seguidor de Línea y cuarto lugar en Minisumo.',
    category: 'Robótica',
    icon: Trophy,
    value: '2 reconocimientos',
  },
  {
    id: 'robotics-infomatrix',
    title: 'Infomatrix',
    description:
      'Primer y segundo lugar en Seguidor de Línea, y primer lugar en Minisumo.',
    category: 'Robótica',
    icon: Trophy,
    value: '3 reconocimientos',
  },
  {
    id: 'engineering',
    title: 'Ingeniería en Sistemas Computacionales',
    description:
      'Formación académica enfocada en desarrollo de software, sistemas y tecnologías de la información.',
    category: 'Formación',
    icon: GraduationCap,
    value: 'Instituto Tecnológico de Tlaxiaco',
  },
  {
    id: 'software-projects',
    title: 'Desarrollo de proyectos',
    description:
      'Construcción de aplicaciones web, APIs, sistemas empresariales y proyectos tecnológicos.',
    category: 'Desarrollo',
    icon: Code2,
    value: 'Full Stack',
  },
];

function ProfileHighlights({
  highlights = defaultHighlights,
  title = 'Logros y experiencias',
  description = 'Algunos de los momentos y proyectos que han formado parte de mi trayectoria profesional y tecnológica.',
  className = '',
}: ProfileHighlightsProps) {
  return (
    <section
      className={`profile-highlights ${className}`.trim()}
      aria-labelledby="profile-highlights-title"
    >
      <div className="profile-highlights__header">
        <div className="profile-highlights__heading-content">
          <span className="profile-highlights__eyebrow">
            <Star size={15} strokeWidth={2.5} aria-hidden="true" />
            Mi trayectoria
          </span>

          <h3
            id="profile-highlights-title"
            className="profile-highlights__title"
          >
            {title}
            <span className="profile-highlights__title-dot">.</span>
          </h3>

          <p className="profile-highlights__description">
            {description}
          </p>
        </div>

        <span className="profile-highlights__counter">
          {String(highlights.length).padStart(2, '0')}
          <small> LOGROS</small>
        </span>
      </div>

      <div className="profile-highlights__grid">
        {highlights.map((highlight, index) => {
          const Icon = highlight.icon;

          return (
            <article
              key={highlight.id}
              className={`profile-highlights__card profile-highlights__card--${index % 4}`}
            >
              <div className="profile-highlights__card-top">
                <div className="profile-highlights__icon">
                  <Icon
                    size={25}
                    strokeWidth={2.1}
                    aria-hidden="true"
                  />
                </div>

                <span className="profile-highlights__category">
                  {highlight.category}
                </span>

                <span className="profile-highlights__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="profile-highlights__card-content">
                <h4>{highlight.title}</h4>

                <p>{highlight.description}</p>
              </div>

              {highlight.value && (
                <div className="profile-highlights__card-footer">
                  <span>{highlight.value}</span>

                  <ArrowUpRight
                    size={20}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProfileHighlights;

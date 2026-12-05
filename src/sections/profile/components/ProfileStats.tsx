
import {
  FolderGit2,
  Code2,
  Trophy,
  BriefcaseBusiness,
} from 'lucide-react';

interface ProfileStat {
  id: string;
  value: string;
  label: string;
  description?: string;
  icon: typeof FolderGit2;
}

interface ProfileStatsProps {
  stats?: ProfileStat[];
  title?: string;
  description?: string;
  className?: string;
}

const defaultStats: ProfileStat[] = [
  {
    id: 'projects',
    value: '20+',
    label: 'Proyectos',
    description: 'Proyectos personales y académicos.',
    icon: FolderGit2,
  },
  {
    id: 'technologies',
    value: '15+',
    label: 'Tecnologías',
    description: 'Herramientas y tecnologías exploradas.',
    icon: Code2,
  },
  {
    id: 'awards',
    value: '10+',
    label: 'Reconocimientos',
    description: 'Logros en competencias de robótica.',
    icon: Trophy,
  },
  {
    id: 'experience',
    value: '2025',
    label: 'Experiencia profesional',
    description: 'Experiencia en desarrollo backend.',
    icon: BriefcaseBusiness,
  },
];

function ProfileStats({
  stats = defaultStats,
  title = 'Mi trayectoria en números',
  description = 'Una pequeña perspectiva de mi recorrido en el desarrollo de software y la tecnología.',
  className = '',
}: ProfileStatsProps) {
  return (
    <section
      className={`profile-stats ${className}`.trim()}
      aria-labelledby="profile-stats-title"
    >
      <div className="profile-stats__header">
        <h3
          id="profile-stats-title"
          className="profile-stats__title"
        >
          {title}
        </h3>

        <p className="profile-stats__description">
          {description}
        </p>
      </div>

      <div className="profile-stats__grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.id}
              className="profile-stats__item"
            >
              <div className="profile-stats__icon">
                <Icon
                  size={22}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div className="profile-stats__content">
                <strong className="profile-stats__value">
                  {stat.value}
                </strong>

                <h4 className="profile-stats__label">
                  {stat.label}
                </h4>

                {stat.description && (
                  <p className="profile-stats__detail">
                    {stat.description}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProfileStats;

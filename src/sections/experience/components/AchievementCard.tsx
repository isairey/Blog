
import {
  Trophy,
  Medal,
  Award,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Star,
} from 'lucide-react';

export type AchievementCategory =
  | 'robotics'
  | 'competition'
  | 'academic'
  | 'professional'
  | 'other';

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: AchievementCategory;
  position?: string;
  date?: string;
  location?: string;
  description?: string;
  event?: string;
  technologies?: string[];
  url?: string;
}

interface AchievementCardProps {
  achievements?: Achievement[];
  showDescription?: boolean;
  showMetadata?: boolean;
  showTechnologies?: boolean;
  className?: string;
}

const categoryLabels: Record<AchievementCategory, string> = {
  robotics: 'Robótica',
  competition: 'Competencia',
  academic: 'Académico',
  professional: 'Profesional',
  other: 'Otro',
};

const defaultAchievements: Achievement[] = [
  {
    id: 'robomatrix-seguidor-master',
    title: '1.er lugar',
    position: '1.er lugar',
    organization: 'Robomatrix Continental',
    category: 'robotics',
    event: 'Seguidor de Línea Master',
    description:
      'Reconocimiento obtenido por el desempeño del robot en la competencia de seguimiento de línea.',
  },
  {
    id: 'roboduca-minisumo',
    title: '1.er y 2.º lugar',
    position: '1.er y 2.º lugar',
    organization: 'RoboDuca',
    category: 'robotics',
    event: 'Minisumo',
    description:
      'Resultados destacados en la categoría Minisumo, con participación de robots del equipo.',
  },
  {
    id: 'roboduca-seguidor',
    title: '1.er lugar',
    position: '1.er lugar',
    organization: 'RoboDuca',
    category: 'robotics',
    event: 'Seguidor de Línea',
  },
  {
    id: 'robochallenge-seguidor',
    title: '3.er lugar',
    position: '3.er lugar',
    organization: 'RoboChallenge',
    category: 'robotics',
    event: 'Seguidor de Línea',
  },
  {
    id: 'robochallenge-minisumo',
    title: '4.º lugar',
    position: '4.º lugar',
    organization: 'RoboChallenge',
    category: 'robotics',
    event: 'Minisumo',
  },
  {
    id: 'infomatrix-seguidor',
    title: '1.er y 2.º lugar',
    position: '1.er y 2.º lugar',
    organization: 'Infomatrix',
    category: 'competition',
    event: 'Seguidor de Línea',
  },
  {
    id: 'infomatrix-minisumo',
    title: '1.er lugar',
    position: '1.er lugar',
    organization: 'Infomatrix',
    category: 'competition',
    event: 'Minisumo',
  },
];

function getAchievementIcon(position?: string) {
  if (!position) return Award;

  if (position.includes('1.er')) return Trophy;
  if (position.includes('2.º')) return Medal;
  if (position.includes('3.er')) return Medal;

  return Star;
}

function AchievementCard({
  achievements = defaultAchievements,
  showDescription = true,
  showMetadata = true,
  showTechnologies = true,
  className = '',
}: AchievementCardProps) {
  return (
    <div
      className={`achievement-card-list ${className}`.trim()}
      aria-label="Logros y reconocimientos"
    >
      {achievements.length > 0 ? (
        achievements.map((achievement) => {
          const AchievementIcon = getAchievementIcon(
            achievement.position,
          );

          return (
            <article
              key={achievement.id}
              className="achievement-card"
            >
              <div className="achievement-card__icon">
                <AchievementIcon
                  size={23}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div className="achievement-card__content">
                <div className="achievement-card__top">
                  <span className="achievement-card__category">
                    {categoryLabels[achievement.category]}
                  </span>

                  {achievement.position && (
                    <span className="achievement-card__position">
                      {achievement.position}
                    </span>
                  )}
                </div>

                <h4 className="achievement-card__title">
                  {achievement.event || achievement.title}
                </h4>

                <p className="achievement-card__organization">
                  {achievement.organization}
                </p>

                {showDescription && achievement.description && (
                  <p className="achievement-card__description">
                    {achievement.description}
                  </p>
                )}

                {showMetadata && (
                  <div className="achievement-card__metadata">
                    {achievement.date && (
                      <span>
                        <CalendarDays
                          size={14}
                          aria-hidden="true"
                        />
                        {achievement.date}
                      </span>
                    )}

                    {achievement.location && (
                      <span>
                        <MapPin
                          size={14}
                          aria-hidden="true"
                        />
                        {achievement.location}
                      </span>
                    )}
                  </div>
                )}

                {showTechnologies &&
                  achievement.technologies &&
                  achievement.technologies.length > 0 && (
                    <div className="achievement-card__technologies">
                      {achievement.technologies.map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                {achievement.url && (
                  <a
                    href={achievement.url}
                    className="achievement-card__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver reconocimiento
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </article>
          );
        })
      ) : (
        <p className="achievement-card-list__empty">
          Los reconocimientos se mostrarán próximamente.
        </p>
      )}
    </div>
  );
}

export default AchievementCard;

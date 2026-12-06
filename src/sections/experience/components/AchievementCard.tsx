
import {
  Trophy,
  Medal,
  Award,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Star,
  Sparkles,
  Crown,
  Cpu,
  Target,
} from 'lucide-react';

import './AchievementCard.css';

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

function getAchievementColor(position?: string) {
  if (!position) return 'purple';

  if (position.includes('1.er')) return 'yellow';
  if (position.includes('2.º')) return 'cyan';
  if (position.includes('3.er')) return 'pink';

  return 'green';
}

function getAchievementPlace(position?: string) {
  if (!position) return 'RECONOCIMIENTO';

  if (position.includes('1.er')) return 'PRIMER LUGAR';
  if (position.includes('2.º')) return 'SEGUNDO LUGAR';
  if (position.includes('3.er')) return 'TERCER LUGAR';

  return 'PARTICIPACIÓN';
}

function AchievementCard({
  achievements = defaultAchievements,
  showDescription = true,
  showMetadata = true,
  showTechnologies = true,
  className = '',
}: AchievementCardProps) {
  const firstPlaces = achievements.filter((item) =>
    item.position?.includes('1.er'),
  ).length;

  const secondPlaces = achievements.filter((item) =>
    item.position?.includes('2.º'),
  ).length;

  const otherPlaces = achievements.length - firstPlaces - secondPlaces;

  return (
    <section
      className={`achievement-card-list ${className}`.trim()}
      aria-label="Logros y reconocimientos"
    >
      <div className="achievement-card-list__heading">
        <div>
          <span className="achievement-card-list__eyebrow">
            <Sparkles size={15} />
            LOGROS Y RECONOCIMIENTOS
          </span>

          <h3>Mi trayectoria en competencias</h3>

          <p>
            Experiencias, desafíos y resultados obtenidos en competencias
            de robótica y tecnología.
          </p>
        </div>

        <div className="achievement-card-list__trophy">
          <Trophy size={34} />
          <span>PALMARÉS</span>
        </div>
      </div>

      <div className="achievement-card-list__stats">
        <div className="achievement-stat achievement-stat--yellow">
          <div className="achievement-stat__icon">
            <Trophy size={21} />
          </div>
          <div>
            <strong>{String(firstPlaces).padStart(2, '0')}</strong>
            <span>PRIMEROS LUGARES</span>
          </div>
        </div>

        <div className="achievement-stat achievement-stat--cyan">
          <div className="achievement-stat__icon">
            <Medal size={21} />
          </div>
          <div>
            <strong>{String(secondPlaces).padStart(2, '0')}</strong>
            <span>SEGUNDOS LUGARES</span>
          </div>
        </div>

        <div className="achievement-stat achievement-stat--purple">
          <div className="achievement-stat__icon">
            <Award size={21} />
          </div>
          <div>
            <strong>{String(otherPlaces).padStart(2, '0')}</strong>
            <span>OTROS RESULTADOS</span>
          </div>
        </div>

        <div className="achievement-stat achievement-stat--green">
          <div className="achievement-stat__icon">
            <Star size={21} />
          </div>
          <div>
            <strong>{String(achievements.length).padStart(2, '0')}</strong>
            <span>RECONOCIMIENTOS</span>
          </div>
        </div>
      </div>

      {achievements.length > 0 ? (
        <div className="achievement-card-list__grid">
          {achievements.map((achievement, index) => {
            const AchievementIcon = getAchievementIcon(
              achievement.position,
            );

            const color = getAchievementColor(achievement.position);

            return (
              <article
                key={achievement.id}
                className={`achievement-card achievement-card--${color}`}
              >
                <div className="achievement-card__top">
                  <div className="achievement-card__top-label">
                    <span>
                      COMPETENCIA / {String(index + 1).padStart(2, '0')}
                    </span>
                    <Cpu size={19} />
                  </div>

                  <div className="achievement-card__watermark">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="achievement-card__medal">
                    <AchievementIcon size={34} strokeWidth={2.1} />
                  </div>

                  <span className="achievement-card__category">
                    {categoryLabels[achievement.category]}
                  </span>
                </div>

                <div className="achievement-card__content">
                  <div className="achievement-card__position">
                    <Crown size={15} />
                    {getAchievementPlace(achievement.position)}
                  </div>

                  <h4 className="achievement-card__title">
                    {achievement.event || achievement.title}
                  </h4>

                  <div className="achievement-card__organization">
                    <Target size={16} />
                    <strong>{achievement.organization}</strong>
                  </div>

                  {showDescription && achievement.description && (
                    <p className="achievement-card__description">
                      {achievement.description}
                    </p>
                  )}

                  {showMetadata &&
                    (achievement.date || achievement.location) && (
                      <div className="achievement-card__metadata">
                        {achievement.date && (
                          <span>
                            <CalendarDays size={15} />
                            {achievement.date}
                          </span>
                        )}

                        {achievement.location && (
                          <span>
                            <MapPin size={15} />
                            {achievement.location}
                          </span>
                        )}
                      </div>
                    )}

                  {showTechnologies &&
                    achievement.technologies &&
                    achievement.technologies.length > 0 && (
                      <div className="achievement-card__technologies">
                        <span className="achievement-card__technologies-label">
                          TECNOLOGÍAS
                        </span>

                        <div className="achievement-card__technologies-list">
                          {achievement.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>
                      </div>
                    )}

                  <div className="achievement-card__footer">
                    {achievement.url ? (
                      <a
                        href={achievement.url}
                        className="achievement-card__link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver reconocimiento
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="achievement-card__registered">
                        <BadgeCheckIcon />
                        Reconocimiento registrado
                      </span>
                    )}

                    <span className="achievement-card__footer-symbol">
                      ✳
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="achievement-card-list__empty">
          <Trophy size={32} />
          <strong>Próximamente</strong>
          <p>Los reconocimientos se mostrarán aquí.</p>
        </div>
      )}
    </section>
  );
}

function BadgeCheckIcon() {
  return <Award size={16} aria-hidden="true" />;
}

export default AchievementCard;


import './SkillLevel.css';

export type SkillLevelType =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

interface SkillLevelProps {
  level: SkillLevelType;
  showLabel?: boolean;
  showProgress?: boolean;
  className?: string;
}

interface SkillLevelConfig {
  label: string;
  percentage: number;
  shortLabel: string;
}

const skillLevels: Record<SkillLevelType, SkillLevelConfig> = {
  beginner: {
    label: 'Básico',
    shortLabel: 'BAS',
    percentage: 25,
  },
  intermediate: {
    label: 'Intermedio',
    shortLabel: 'INT',
    percentage: 50,
  },
  advanced: {
    label: 'Avanzado',
    shortLabel: 'ADV',
    percentage: 75,
  },
  expert: {
    label: 'Experto',
    shortLabel: 'EXP',
    percentage: 100,
  },
};

export default function SkillLevel({
  level,
  showLabel = true,
  showProgress = false,
  className = '',
}: SkillLevelProps) {
  const config = skillLevels[level];

  const classes = [
    'skill-level',
    `skill-level--${level}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      aria-label={`Nivel de dominio: ${config.label}`}
    >
      {showLabel && (
        <span className="skill-level__label">
          {config.label}
        </span>
      )}

      {showProgress && (
        <div className="skill-level__progress-wrapper">
          <div className="skill-level__progress-info">
            <span className="skill-level__progress-title">
              DOMINIO
            </span>

            <span className="skill-level__percentage">
              {config.percentage}%
            </span>
          </div>

          <div
            className="skill-level__progress"
            role="progressbar"
            aria-label={`Nivel ${config.label}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={config.percentage}
          >
            <span
              className="skill-level__progress-fill"
              style={{
                width: `${config.percentage}%`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

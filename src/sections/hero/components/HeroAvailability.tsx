
import {
  CheckCircle2,
  Clock3,
  CircleDot,
} from 'lucide-react';

export type AvailabilityStatus =
  | 'available'
  | 'busy'
  | 'unavailable';

interface HeroAvailabilityProps {
  status?: AvailabilityStatus;
  message?: string;
  showIcon?: boolean;
  className?: string;
}

const availabilityConfig = {
  available: {
    label: 'Disponible para oportunidades',
    shortLabel: 'AVAILABLE',
    icon: CheckCircle2,
    ariaLabel: 'Actualmente disponible',
  },
  busy: {
    label: 'Trabajando en nuevos proyectos',
    shortLabel: 'IN PROGRESS',
    icon: Clock3,
    ariaLabel: 'Actualmente ocupado',
  },
  unavailable: {
    label: 'No disponible por el momento',
    shortLabel: 'UNAVAILABLE',
    icon: CircleDot,
    ariaLabel: 'Actualmente no disponible',
  },
};

function HeroAvailability({
  status = 'available',
  message,
  showIcon = true,
  className = '',
}: HeroAvailabilityProps) {
  const config = availabilityConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={`hero-availability hero-availability--${status} ${className}`.trim()}
      role="status"
      aria-label={config.ariaLabel}
    >
      <span className="hero-availability__status">
        <span className="hero-availability__indicator">
          <span className="hero-availability__indicator-dot" />
        </span>

        <span className="hero-availability__status-label">
          {config.shortLabel}
        </span>
      </span>

      <span className="hero-availability__divider" />

      {showIcon && (
        <Icon
          className="hero-availability__icon"
          size={16}
          strokeWidth={2.8}
          aria-hidden="true"
        />
      )}

      <span className="hero-availability__message">
        {message || config.label}
      </span>

      <span className="hero-availability__asterisk" aria-hidden="true">
        +
      </span>
    </div>
  );
}

export default HeroAvailability;


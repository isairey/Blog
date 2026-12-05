
import { useState } from 'react';
import { CheckCircle2, Clock3, CircleDot } from 'lucide-react';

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
    icon: CheckCircle2,
    ariaLabel: 'Actualmente disponible',
  },
  busy: {
    label: 'Trabajando en nuevos proyectos',
    icon: Clock3,
    ariaLabel: 'Actualmente ocupado',
  },
  unavailable: {
    label: 'No disponible por el momento',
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
  const [config] = useState(() => availabilityConfig[status]);

  const Icon = config.icon;

  return (
    <div
      className={`hero-availability hero-availability--${status} ${className}`.trim()}
      role="status"
      aria-label={config.ariaLabel}
    >
      <span
        className="hero-availability__indicator"
        aria-hidden="true"
      >
        <span className="hero-availability__indicator-dot" />
      </span>

      {showIcon && (
        <Icon
          className="hero-availability__icon"
          size={16}
          aria-hidden="true"
        />
      )}

      <span className="hero-availability__message">
        {message || config.label}
      </span>
    </div>
  );
}

export default HeroAvailability;

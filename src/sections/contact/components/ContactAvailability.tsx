
import {
  
  CheckCircle2,
  Clock3,
  PauseCircle,
  type LucideIcon,
} from 'lucide-react';

export type AvailabilityStatus =
  | 'available'
  | 'busy'
  | 'unavailable';

interface ContactAvailabilityProps {
  status?: AvailabilityStatus;
  title?: string;
  description?: string;
  showIcon?: boolean;
  showIndicator?: boolean;
  className?: string;
}

interface AvailabilityConfig {
  label: string;
  description: string;
  icon: LucideIcon;
}

const availabilityConfig: Record<
  AvailabilityStatus,
  AvailabilityConfig
> = {
  available: {
    label: 'Disponible para oportunidades',
    description: 'Abierto a proyectos, colaboraciones y propuestas laborales.',
    icon: CheckCircle2,
  },
  busy: {
    label: 'Disponibilidad limitada',
    description: 'Actualmente enfocado en proyectos en desarrollo.',
    icon: Clock3,
  },
  unavailable: {
    label: 'No disponible por el momento',
    description: 'No estoy aceptando nuevos proyectos actualmente.',
    icon: PauseCircle,
  },
};

export default function ContactAvailability({
  status = 'available',
  title,
  description,
  showIcon = true,
  showIndicator = true,
  className = '',
}: ContactAvailabilityProps) {
  const config = availabilityConfig[status];
  const StatusIcon = config.icon;

  return (
    <div
      className={[
        'contact-availability',
        `contact-availability--${status}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
    >
      {showIndicator && (
        <span
          className="contact-availability__indicator"
          aria-hidden="true"
        />
      )}

      {showIcon && (
        <span className="contact-availability__icon">
          <StatusIcon size={19} strokeWidth={1.8} />
        </span>
      )}

      <div className="contact-availability__content">
        <span className="contact-availability__title">
          {title ?? config.label}
        </span>

        <span className="contact-availability__description">
          {description ?? config.description}
        </span>
      </div>
    </div>
  );
}

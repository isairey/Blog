
import {
  CheckCircle2,
  Clock3,
  PauseCircle,
  ArrowUpRight,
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
  statusLabel: string;
  code: string;
  icon: LucideIcon;
}

const availabilityConfig: Record<
  AvailabilityStatus,
  AvailabilityConfig
> = {
  available: {
    label: 'Disponible para oportunidades',
    description:
      'Abierto a proyectos, colaboraciones y propuestas laborales.',
    statusLabel: 'AVAILABLE',
    code: 'STATUS_200',
    icon: CheckCircle2,
  },
  busy: {
    label: 'Disponibilidad limitada',
    description:
      'Actualmente enfocado en proyectos en desarrollo.',
    statusLabel: 'LIMITED',
    code: 'STATUS_102',
    icon: Clock3,
  },
  unavailable: {
    label: 'No disponible por el momento',
    description:
      'No estoy aceptando nuevos proyectos actualmente.',
    statusLabel: 'UNAVAILABLE',
    code: 'STATUS_503',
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
      {/* Terminal header */}
      <div className="contact-availability__topbar">
        <div className="contact-availability__window-dots">
          <span />
          <span />
          <span />
        </div>

        <span className="contact-availability__terminal-label">
          AVAILABILITY.exe
        </span>

        <span className="contact-availability__terminal-code">
          {config.code}
        </span>
      </div>

      {/* Main content */}
      <div className="contact-availability__main">
        {showIcon && (
          <div className="contact-availability__icon">
            <StatusIcon
              size={28}
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </div>
        )}

        <div className="contact-availability__content">
          <div className="contact-availability__status-row">
            {showIndicator && (
              <span
                className="contact-availability__indicator"
                aria-hidden="true"
              />
            )}

            <span className="contact-availability__status-label">
              {config.statusLabel}
            </span>
          </div>

          <h3 className="contact-availability__title">
            {title ?? config.label}
          </h3>

          <p className="contact-availability__description">
            {description ?? config.description}
          </p>
        </div>

        <span className="contact-availability__arrow">
          <ArrowUpRight size={22} />
        </span>
      </div>

      {/* Bottom strip */}
      <div className="contact-availability__footer">
        <span>ISAI REYES</span>
        <span>LET'S COLLABORATE ✳</span>
      </div>
    </div>
  );
}


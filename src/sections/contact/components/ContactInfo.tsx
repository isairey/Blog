
import {
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from 'lucide-react';

interface ContactInfoProps {
  icon?: LucideIcon;
  label: string;
  value: string;
  href?: string;
  description?: string;
  external?: boolean;
  className?: string;
}

export default function ContactInfo({
  icon: Icon = Mail,
  label,
  value,
  href,
  description,
  external = false,
  className = '',
}: ContactInfoProps) {
  const content = (
    <>
      <span className="contact-info__icon" aria-hidden="true">
        <Icon size={20} strokeWidth={1.8} />
      </span>

      <span className="contact-info__content">
        <span className="contact-info__label">
          {label}
        </span>

        <span className="contact-info__value">
          {value}
        </span>

        {description && (
          <span className="contact-info__description">
            {description}
          </span>
        )}
      </span>
    </>
  );

  return (
    <div className={`contact-info ${className}`.trim()}>
      {href ? (
        <a
          href={href}
          className="contact-info__link"
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {content}
        </a>
      ) : (
        <div className="contact-info__item">
          {content}
        </div>
      )}
    </div>
  );
}

// Iconos disponibles para utilizar en ContactSection.
export const contactInfoIcons = {
  email: Mail,
  location: MapPin,
  phone: Phone,
};

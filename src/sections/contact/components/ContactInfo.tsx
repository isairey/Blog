
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';

import './ContactInfo.css';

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
        <Icon size={22} strokeWidth={2.2} />
        <span className="contact-info__icon-decoration">✳</span>
      </span>

      <span className="contact-info__content">
        <span className="contact-info__label">
          <span className="contact-info__label-dot" />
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

      {href && (
        <span className="contact-info__arrow" aria-hidden="true">
          <ArrowUpRight size={19} strokeWidth={2.5} />
        </span>
      )}
    </>
  );

  return (
    <div
      className={[
        'contact-info',
        href ? 'contact-info--clickable' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {href ? (
        <a
          href={href}
          className="contact-info__link"
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={`${label}: ${value}${external ? ' (abre en una nueva pestaña)' : ''}`}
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

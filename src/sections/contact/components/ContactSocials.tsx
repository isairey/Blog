
import {
  ArrowUpRight,
  Code2,
  Globe,
  Mail,
  type LucideIcon,
} from 'lucide-react';

interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: LucideIcon;
  username?: string;
}

interface ContactSocialsProps {
  socials?: SocialLink[];
  title?: string;
  showLabels?: boolean;
  showUsernames?: boolean;
  className?: string;
}

const defaultSocials: SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/isairey',
    icon: Code2,
    username: '@isairey',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/',
    icon: Globe,
    username: 'Perfil profesional',
  },
  {
    id: 'email',
    name: 'Email',
    url: 'mailto:tu-correo@ejemplo.com',
    icon: Mail,
    username: 'Envíame un mensaje',
  },
];

export default function ContactSocials({
  socials = defaultSocials,
  title = 'También puedes encontrarme en',
  showLabels = true,
  showUsernames = false,
  className = '',
}: ContactSocialsProps) {
  return (
    <div className={`contact-socials ${className}`.trim()}>
      {title && (
        <h4 className="contact-socials__title">
          {title}
        </h4>
      )}

      <div className="contact-socials__list">
        {socials.map((social) => {
          const SocialIcon = social.icon;

          const isExternal = social.url.startsWith('https://') ||
            social.url.startsWith('http://');

          return (
            <a
              key={social.id}
              href={social.url}
              className="contact-socials__link"
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={`Visitar ${social.name}`}
            >
              <span className="contact-socials__icon">
                <SocialIcon size={19} strokeWidth={1.8} />
              </span>

              {showLabels && (
                <span className="contact-socials__content">
                  <span className="contact-socials__name">
                    {social.name}
                  </span>

                  {showUsernames && social.username && (
                    <span className="contact-socials__username">
                      {social.username}
                    </span>
                  )}
                </span>
              )}

              <ArrowUpRight
                className="contact-socials__arrow"
                size={16}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}

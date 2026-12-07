
import {
  ArrowUpRight,
  Code2,
  Globe,
  Mail,
  Terminal,
  type LucideIcon,
} from 'lucide-react';

import './ContactSocials.css';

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
    url: 'mailto:isai.reyes.dev@gmail.com',
    icon: Mail,
    username: 'Envíame un mensaje',
  },
];

const socialColors: Record<string, string> = {
  github: 'purple',
  linkedin: 'cyan',
  email: 'yellow',
};

export default function ContactSocials({
  socials = defaultSocials,
  title = 'También puedes encontrarme en',
  showLabels = true,
  showUsernames = false,
  className = '',
}: ContactSocialsProps) {
  return (
    <section
      className={`contact-socials ${className}`.trim()}
      aria-label="Redes sociales y contacto"
    >
      {title && (
        <div className="contact-socials__heading">
          <div className="contact-socials__heading-icon">
            <Terminal size={16} strokeWidth={2.5} />
          </div>

          <h4 className="contact-socials__title">{title}</h4>

          <span className="contact-socials__heading-code">
            SOCIAL_LINKS
          </span>
        </div>
      )}

      <div className="contact-socials__list">
        {socials.map((social, index) => {
          const SocialIcon = social.icon;

          const isExternal =
            social.url.startsWith('https://') ||
            social.url.startsWith('http://');

          const color = socialColors[social.id] ?? 'primary';

          return (
            <a
              key={social.id}
              href={social.url}
              className={`contact-socials__link contact-socials__link--${color}`}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={`Visitar ${social.name}${social.username ? `: ${social.username}` : ''}`}
            >
              <span className="contact-socials__index">
                0{index + 1}
              </span>

              <span className="contact-socials__icon">
                <SocialIcon size={21} strokeWidth={2.2} />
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

              <span className="contact-socials__arrow">
                <ArrowUpRight size={19} strokeWidth={2.5} />
              </span>
            </a>
          );
        })}
      </div>

      <div className="contact-socials__footer">
        <span className="contact-socials__footer-dot" />
        <span>LET'S CONNECT</span>
        <span className="contact-socials__footer-line" />
        <span className="contact-socials__footer-code">END_OF_LIST</span>
      </div>
    </section>
  );
}

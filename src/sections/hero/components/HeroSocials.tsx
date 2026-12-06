
import {
  Code,
  BriefcaseBusiness,
  Mail,
  ExternalLink,
} from 'lucide-react';

interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: typeof Code;
  external?: boolean;
}

interface HeroSocialsProps {
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
  showLabels?: boolean;
  className?: string;
}

function HeroSocials({
  githubUrl = 'https://github.com/isairey',
  linkedinUrl = '',
  email = '',
  showLabels = true,
  className = '',
}: HeroSocialsProps) {
  const socialLinks: SocialLink[] = [
    {
      id: 'github',
      label: 'GitHub',
      href: githubUrl,
      icon: Code,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: linkedinUrl,
      icon: BriefcaseBusiness,
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: email.trim() ? `mailto:${email.trim()}` : '',
      icon: Mail,
      external: false,
    },
  ];

  const visibleLinks = socialLinks.filter(
    ({ href }) => href.trim().length > 0,
  );

  if (visibleLinks.length === 0) {
    return null;
  }

  return (
    <nav
      className={`hero-socials ${className}`.trim()}
      aria-label="Redes sociales y contacto"
    >
      {visibleLinks.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.id}
            href={social.href}
            className="hero-socials__link"
            target={social.external ? '_blank' : undefined}
            rel={
              social.external
                ? 'noopener noreferrer'
                : undefined
            }
            aria-label={social.label}
          >
            <Icon
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
            />

            {showLabels && (
              <span className="hero-socials__label">
                {social.label}
              </span>
            )}

            {social.external && (
              <ExternalLink
                size={12}
                className="hero-socials__external"
                aria-hidden="true"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}

export default HeroSocials;

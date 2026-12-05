
import { ArrowRight, Download, Mail } from 'lucide-react';

import Button from '@/components/common/Button/Button';

interface HeroActionsProps {
  projectsHref?: string;
  contactHref?: string;
  cvHref?: string;
  projectsLabel?: string;
  contactLabel?: string;
  cvLabel?: string;
  showContact?: boolean;
  showCV?: boolean;
  className?: string;
}

function HeroActions({
  projectsHref = '#projects',
  contactHref = '#contact',
  cvHref = '/documents/cv-isai-reyes.pdf',
  projectsLabel = 'Ver proyectos',
  contactLabel = 'Contactarme',
  cvLabel = 'Descargar CV',
  showContact = true,
  showCV = true,
  className = '',
}: HeroActionsProps) {
  return (
    <div className={`hero-actions ${className}`.trim()}>
      {/* Projects button */}
      <Button
        variant="primary"
        size="large"
        rightIcon={<ArrowRight size={18} />}
        onClick={() => {
          document.querySelector(projectsHref)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }}
      >
        {projectsLabel}
      </Button>

      {/* Contact button */}
      {showContact && (
        <Button
          variant="outline"
          size="large"
          leftIcon={<Mail size={18} />}
          onClick={() => {
            document.querySelector(contactHref)?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
        >
          {contactLabel}
        </Button>
      )}

      {/* Download CV button */}
      {showCV && (
        <a
          href={cvHref}
          className="hero-actions__cv"
          download
          aria-label="Descargar currículum en PDF"
        >
          <Download size={17} aria-hidden="true" />
          <span>{cvLabel}</span>
        </a>
      )}
    </div>
  );
}

export default HeroActions;

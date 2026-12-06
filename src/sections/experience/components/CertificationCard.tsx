
import {
  BadgeCheck,
  BookOpen,
  CalendarDays,
  ExternalLink,
  GraduationCap,
  Clock,
  Sparkles,
  Award,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

import './CertificationCard.css';

export type CertificationStatus =
  | 'completed'
  | 'in-progress'
  | 'planned';

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  category?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  status?: CertificationStatus;
  description?: string;
  skills?: string[];
}

interface CertificationCardProps {
  certifications?: Certification[];
  showDescription?: boolean;
  showSkills?: boolean;
  showCredentialId?: boolean;
  className?: string;
}

const statusLabels: Record<CertificationStatus, string> = {
  completed: 'Completado',
  'in-progress': 'En curso',
  planned: 'Planeado',
};

const statusIcons = {
  completed: BadgeCheck,
  'in-progress': Clock,
  planned: BookOpen,
};

const cardColors = ['green', 'purple', 'yellow', 'cyan', 'pink'];

const defaultCertifications: Certification[] = [
  {
    id: 'platzi-learning',
    name: 'Formación y cursos de tecnología',
    issuer: 'Platzi',
    category: 'Desarrollo de software',
    status: 'completed',
    description:
      'Aprendizaje complementario en programación, desarrollo web y tecnologías de software.',
    skills: [
      'Desarrollo web',
      'Programación',
      'Tecnologías de software',
    ],
  },
  {
    id: 'udemy-learning',
    name: 'Cursos especializados',
    issuer: 'Udemy',
    category: 'Desarrollo y tecnología',
    status: 'completed',
    description:
      'Formación autodidacta mediante cursos enfocados en herramientas y tecnologías de desarrollo.',
    skills: [
      'Desarrollo de aplicaciones',
      'Herramientas de desarrollo',
    ],
  },
  {
    id: 'cisco-learning',
    name: 'Formación tecnológica',
    issuer: 'Cisco Networking Academy',
    category: 'Redes y tecnología',
    status: 'completed',
    description:
      'Aprendizaje complementario en fundamentos tecnológicos y conocimientos relacionados con redes.',
    skills: [
      'Fundamentos de redes',
      'Tecnologías de información',
    ],
  },
];

function CertificationCard({
  certifications = defaultCertifications,
  showDescription = true,
  showSkills = true,
  showCredentialId = true,
  className = '',
}: CertificationCardProps) {
  return (
    <section
      className={`certification-card-list ${className}`.trim()}
      aria-label="Certificaciones y aprendizaje"
    >
      <div className="certification-card-list__heading">
        <div>
          <span className="certification-card-list__eyebrow">
            <Sparkles size={15} />
            APRENDIZAJE CONTINUO
          </span>

          <h3>Certificaciones y formación</h3>

          <p>
            Conocimiento que evoluciona a través de la práctica y el
            aprendizaje constante.
          </p>
        </div>

        <div className="certification-card-list__counter">
          <strong>{String(certifications.length).padStart(2, '0')}</strong>
          <span>FORMACIONES</span>
        </div>
      </div>

      {certifications.length > 0 ? (
        <div className="certification-card-list__grid">
          {certifications.map((certification, index) => {
            const status = certification.status ?? 'completed';
            const StatusIcon = statusIcons[status];
            const color = cardColors[index % cardColors.length];

            return (
              <article
                key={certification.id}
                className={`certification-card certification-card--${color}`}
              >
                <div className="certification-card__top">
                  <div className="certification-card__top-label">
                    <span>FORMACIÓN / {String(index + 1).padStart(2, '0')}</span>
                    <Award size={21} />
                  </div>

                  <div className="certification-card__watermark">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="certification-card__icon">
                    <GraduationCap size={29} strokeWidth={2.1} />
                  </div>

                  {certification.category && (
                    <span className="certification-card__category">
                      {certification.category}
                    </span>
                  )}
                </div>

                <div className="certification-card__content">
                  <div className="certification-card__header">
                    <div className="certification-card__title-group">
                      <h4 className="certification-card__title">
                        {certification.name}
                      </h4>

                      <p className="certification-card__issuer">
                        <ShieldCheck size={16} />
                        {certification.issuer}
                      </p>
                    </div>

                    <span
                      className={`certification-card__status certification-card__status--${status}`}
                    >
                      <StatusIcon size={14} />
                      {statusLabels[status]}
                    </span>
                  </div>

                  {showDescription && certification.description && (
                    <p className="certification-card__description">
                      {certification.description}
                    </p>
                  )}

                  {(certification.issueDate ||
                    certification.expirationDate) && (
                    <div className="certification-card__dates">
                      <CalendarDays size={16} />

                      {certification.issueDate && (
                        <span>
                          Emisión: <strong>{certification.issueDate}</strong>
                        </span>
                      )}

                      {certification.expirationDate && (
                        <span>
                          Vigencia: <strong>{certification.expirationDate}</strong>
                        </span>
                      )}
                    </div>
                  )}

                  {showCredentialId && certification.credentialId && (
                    <div className="certification-card__credential">
                      <span>ID DE CREDENCIAL</span>
                      <strong>{certification.credentialId}</strong>
                    </div>
                  )}

                  {showSkills &&
                    certification.skills &&
                    certification.skills.length > 0 && (
                      <div className="certification-card__skills">
                        <span className="certification-card__skills-label">
                          CONOCIMIENTOS
                        </span>

                        <div className="certification-card__skills-list">
                          {certification.skills.map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                      </div>
                    )}

                  <div className="certification-card__footer">
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        className="certification-card__link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver credencial
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="certification-card__no-link">
                        <BadgeCheck size={16} />
                        Formación registrada
                      </span>
                    )}

                    <span className="certification-card__footer-symbol">
                      ✳
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="certification-card-list__empty">
          <div className="certification-card-list__empty-icon">
            <BookOpen size={30} />
          </div>

          <strong>Próximamente</strong>

          <p>
            Las certificaciones y formaciones se mostrarán aquí.
          </p>
        </div>
      )}
    </section>
  );
}

export default CertificationCard;


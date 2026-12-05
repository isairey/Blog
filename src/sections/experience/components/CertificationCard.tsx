
import {
  BadgeCheck,
  BookOpen,
  CalendarDays,
  ExternalLink,
  GraduationCap,
  Clock,
} from 'lucide-react';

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
    <div
      className={`certification-card-list ${className}`.trim()}
      aria-label="Certificaciones y aprendizaje"
    >
      {certifications.length > 0 ? (
        certifications.map((certification) => {
          const status = certification.status ?? 'completed';

          return (
            <article
              key={certification.id}
              className="certification-card"
            >
              <div className="certification-card__icon">
                {status === 'completed' ? (
                  <BadgeCheck
                    size={24}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                ) : status === 'in-progress' ? (
                  <Clock
                    size={24}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                ) : (
                  <BookOpen
                    size={24}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="certification-card__content">
                <div className="certification-card__header">
                  <div>
                    {certification.category && (
                      <span className="certification-card__category">
                        {certification.category}
                      </span>
                    )}

                    <h4 className="certification-card__title">
                      {certification.name}
                    </h4>

                    <p className="certification-card__issuer">
                      <GraduationCap
                        size={15}
                        aria-hidden="true"
                      />
                      {certification.issuer}
                    </p>
                  </div>

                  <span
                    className={`certification-card__status certification-card__status--${status}`}
                  >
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
                    <CalendarDays
                      size={15}
                      aria-hidden="true"
                    />

                    {certification.issueDate && (
                      <span>
                        Emisión: {certification.issueDate}
                      </span>
                    )}

                    {certification.expirationDate && (
                      <span>
                        Vigencia: {certification.expirationDate}
                      </span>
                    )}
                  </div>
                )}

                {showCredentialId && certification.credentialId && (
                  <p className="certification-card__credential">
                    ID de credencial: {certification.credentialId}
                  </p>
                )}

                {showSkills &&
                  certification.skills &&
                  certification.skills.length > 0 && (
                    <div className="certification-card__skills">
                      {certification.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  )}

                {certification.credentialUrl && (
                  <a
                    href={certification.credentialUrl}
                    className="certification-card__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver credencial
                    <ExternalLink
                      size={15}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </article>
          );
        })
      ) : (
        <p className="certification-card-list__empty">
          Las certificaciones se mostrarán próximamente.
        </p>
      )}
    </div>
  );
}

export default CertificationCard;

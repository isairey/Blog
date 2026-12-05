
import { Code2, GraduationCap, Lightbulb, Rocket } from 'lucide-react';

interface BiographyParagraph {
  id: string;
  content: string;
}

interface ProfileBiographyProps {
  paragraphs?: BiographyParagraph[];
  showHighlights?: boolean;
  className?: string;
}

const defaultParagraphs: BiographyParagraph[] = [
  {
    id: 'introduction',
    content:
      'Soy desarrollador de software con formación en Ingeniería en Sistemas Computacionales. Me apasiona diseñar y construir soluciones tecnológicas que resuelvan problemas reales mediante código, creatividad y pensamiento lógico.',
  },
  {
    id: 'experience',
    content:
      'He trabajado en el desarrollo de aplicaciones web y sistemas empresariales, especialmente en el área backend, participando en la construcción de APIs, diseño de bases de datos y desarrollo de arquitecturas utilizando tecnologías como Java, Spring Boot y PostgreSQL.',
  },
  {
    id: 'interests',
    content:
      'También me interesa explorar áreas como inteligencia artificial, Machine Learning, Deep Learning y Computer Vision. Disfruto aprender nuevas tecnologías, experimentar con ideas y transformar conceptos en proyectos funcionales.',
  },
  {
    id: 'mindset',
    content:
      'Mi objetivo es seguir creciendo como desarrollador Full Stack, creando software de calidad, participando en proyectos desafiantes y manteniendo una mentalidad de aprendizaje constante.',
  },
];

const biographyHighlights = [
  {
    id: 'development',
    icon: Code2,
    title: 'Desarrollo de software',
    description: 'Aplicaciones web, APIs y sistemas empresariales.',
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Formación tecnológica',
    description: 'Ingeniería en Sistemas Computacionales.',
  },
  {
    id: 'innovation',
    icon: Lightbulb,
    title: 'Innovación e investigación',
    description: 'Inteligencia artificial y nuevas tecnologías.',
  },
  {
    id: 'growth',
    icon: Rocket,
    title: 'Aprendizaje continuo',
    description: 'Exploración constante de herramientas y metodologías.',
  },
];

function ProfileBiography({
  paragraphs = defaultParagraphs,
  showHighlights = true,
  className = '',
}: ProfileBiographyProps) {
  return (
    <div className={`profile-biography ${className}`.trim()}>
      <div className="profile-biography__content">
        <div className="profile-biography__text">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph.id}
              className="profile-biography__paragraph"
            >
              {paragraph.content}
            </p>
          ))}
        </div>

        {showHighlights && (
          <div className="profile-biography__highlights">
            {biographyHighlights.map((highlight) => {
              const Icon = highlight.icon;

              return (
                <article
                  key={highlight.id}
                  className="profile-biography__highlight"
                >
                  <div className="profile-biography__highlight-icon">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="profile-biography__highlight-content">
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileBiography;


import { ArrowDown, Code2 } from 'lucide-react';

interface HeroContentProps {
  greeting?: string;
  name?: string;
  role?: string;
  description?: string;
  specialties?: string[];
  showScrollIndicator?: boolean;
  className?: string;
}

const DEFAULT_SPECIALTIES = [
  'Full Stack Development',
  'Artificial Intelligence',
  'Software Engineering',
];

function HeroContent({
  greeting = 'HOLA, SOY',
  name = 'Isaí Reyes',
  role = 'Desarrollador Full Stack',
  description = 'Construyo aplicaciones web, APIs y soluciones de software enfocadas en resolver problemas reales. Me apasiona explorar nuevas tecnologías, la inteligencia artificial y crear experiencias digitales.',
  specialties = DEFAULT_SPECIALTIES,
  showScrollIndicator = true,
  className = '',
}: HeroContentProps) {
  return (
    <div className={`hero-content ${className}`.trim()}>
      {/* Greeting */}
      <p className="hero-content__greeting">
        <span className="hero-content__greeting-line" />
        {greeting}
      </p>

      {/* Main heading */}
      <div className="hero-content__heading">
        <h1
          id="hero-title"
          className="hero-content__name"
        >
          {name}
        </h1>

        <h2 className="hero-content__role">
          {role}
          <span
            className="hero-content__role-accent"
            aria-hidden="true"
          >
            .
          </span>
        </h2>
      </div>

      {/* Description */}
      <p className="hero-content__description">
        {description}
      </p>

      {/* Specialties */}
      {specialties.length > 0 && (
        <ul
          className="hero-content__specialties"
          aria-label="Áreas de especialización"
        >
          {specialties.map((specialty) => (
            <li
              key={specialty}
              className="hero-content__specialty"
            >
              <Code2
                size={15}
                aria-hidden="true"
              />

              <span>{specialty}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Scroll indicator */}
      {showScrollIndicator && (
        <a
          href="#profile"
          className="hero-content__scroll"
          aria-label="Conocer más sobre mí"
        >
          <span>Descubre más</span>

          <ArrowDown
            size={16}
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}

export default HeroContent;

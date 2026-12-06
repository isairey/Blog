
import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Zap,
} from 'lucide-react';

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

const ROTATING_ROLES = [
  'FULL STACK DEVELOPER',
  'BACKEND DEVELOPER',
  'FRONTEND DEVELOPER',
  'SOFTWARE ENGINEER',
  'AI DEVELOPER',
  'JAVA DEVELOPER',
  'REACT DEVELOPER',
];

function HeroContent({
  greeting = 'DISPONIBLE · MÉXICO (REMOTO / HÍBRIDO)',
  name = 'Isaí Reyes',
  role = 'Desarrollador Full Stack',
  description = 'Diseño y desarrollo aplicaciones web, APIs y sistemas que resuelven problemas reales. Me interesa construir software bien estructurado, escalable y con una buena experiencia de usuario.',
  specialties = DEFAULT_SPECIALTIES,
  showScrollIndicator = true,
  className = '',
}: HeroContentProps) {
  const [activeRole, setActiveRole] = useState(0);

  // Cambiar el rol automáticamente cada 3 segundos
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveRole((currentRole) => (
        (currentRole + 1) % ROTATING_ROLES.length
      ));
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const nameParts = name.trim().split(/\s+/);
  const firstName = nameParts[0] || 'Isaí';
  const lastName = nameParts.slice(1).join(' ');

  const specialtyIcons = [Code2, Cpu, Database];

  return (
    <div className={`hero-content ${className}`.trim()}>

      {/* Decorative stickers */}
      <div
        className="hero-content__sticker hero-content__sticker--code"
        aria-hidden="true"
      >
        <Braces size={17} />
        <span>CODE / BUILD</span>
      </div>

      <div
        className="hero-content__sticker hero-content__sticker--spark"
        aria-hidden="true"
      >
        <Sparkles size={20} />
      </div>

      {/* Availability and rotating role labels */}
      <div className="hero-content__topline">

        <p className="hero-content__greeting">
          <span
            className="hero-content__greeting-dot"
            aria-hidden="true"
          />
          {greeting}
        </p>

        <div
          className="hero-content__role-badge"
          aria-live="polite"
          aria-atomic="true"
        >
          <span
            className="hero-content__role-badge-indicator"
            aria-hidden="true"
          />

          <span
            key={activeRole}
            className="hero-content__role-badge-text"
          >
            {ROTATING_ROLES[activeRole]}
          </span>
        </div>

      </div>

      {/* Main heading */}
      <div className="hero-content__heading">

        <h1
          id="hero-title"
          className="hero-content__name"
        >
          <span className="hero-content__name-line">
            {firstName}
          </span>

          {lastName && (
            <span className="hero-content__name-line hero-content__name-line--offset">
              {lastName}
              <span className="hero-content__name-period">.</span>
            </span>
          )}
        </h1>

        {/* Professional role */}
        <div className="hero-content__role-wrap">
          <span className="hero-content__role-label">
            MY ROLE
          </span>

          <h2 className="hero-content__role">
            {role}
          </h2>
        </div>

        {/* Decorative headline sticker */}
        <div className="hero-content__headline-sticker">
          <Zap size={19} aria-hidden="true" />

          <span>BUILDING DIGITAL THINGS</span>

          <ArrowUpRight size={17} aria-hidden="true" />
        </div>

      </div>

      {/* Description */}
      <div className="hero-content__description-wrap">
        <span
          className="hero-content__description-mark"
          aria-hidden="true"
        />

        <p className="hero-content__description">
          {description}
        </p>
      </div>

      {/* Specialties */}
      {specialties.length > 0 && (
        <div className="hero-content__specialties-wrap">

          <span className="hero-content__specialties-label">
            WHAT I DO
          </span>

          <ul
            className="hero-content__specialties"
            aria-label="Áreas de especialización"
          >
            {specialties.map((specialty, index) => {
              const Icon = specialtyIcons[
                index % specialtyIcons.length
              ];

              return (
                <li
                  key={specialty}
                  className={`hero-content__specialty hero-content__specialty--${index % 3}`}
                >
                  <Icon
                    size={15}
                    aria-hidden="true"
                  />

                  <span>{specialty}</span>
                </li>
              );
            })}
          </ul>

        </div>
      )}

      {/* Bottom navigation */}
      <div className="hero-content__bottom">

        <span className="hero-content__bottom-index">
          01 / INTRODUCTION
        </span>

        {showScrollIndicator && (
          <a
            href="#profile"
            className="hero-content__scroll"
            aria-label="Conocer más sobre mí"
          >
            <span>SCROLL TO EXPLORE</span>

            <ArrowDown
              size={16}
              aria-hidden="true"
            />
          </a>
        )}

      </div>

    </div>
  );
}

export default HeroContent;

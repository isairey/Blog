
import { useState } from 'react';
import {
  Code2,
  Sparkles,
  Terminal,
  Cpu,
  ArrowUpRight,
  Zap,
} from 'lucide-react';

interface HeroTechnology {
  name: string;
  icon: typeof Code2;
}

interface HeroStat {
  value: string;
  label: string;
}

interface HeroVisualProps {
  image?: string;
  name?: string;
  role?: string;
  technologies?: HeroTechnology[];
  showFloatingCards?: boolean;
  className?: string;
}

const DEFAULT_TECHNOLOGIES: HeroTechnology[] = [
  { name: 'React', icon: Code2 },
  { name: 'Spring Boot', icon: Terminal },
  { name: 'Artificial Intelligence', icon: Cpu },
];

const DEFAULT_STATS: HeroStat[] = [
  { value: 'ERP', label: 'En producción' },
  { value: 'Java 17', label: 'Backend' },
  { value: 'PostgreSQL', label: 'Base de datos' },
  { value: '3FN', label: 'Modelado SQL' },
];

function HeroVisual({
  image = '/images/avatar.png',
  name = 'Isaí Reyes',
  role = 'Full Stack Developer',
  technologies = DEFAULT_TECHNOLOGIES,
  showFloatingCards = true,
  className = '',
}: HeroVisualProps) {
  const [imageError, setImageError] = useState(false);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  return (
    <div className={`hero-visual ${className}`.trim()}>

      {/* Profile header */}
      <article className="hero-visual__profile-card">

        <div className="hero-visual__profile-header">

          <div className="hero-visual__image-wrapper">
            <div className="hero-visual__image-frame">
              {!imageError && image ? (
                <img
                  src={image}
                  alt={`Fotografía de ${name}`}
                  className="hero-visual__image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  className="hero-visual__fallback"
                  role="img"
                  aria-label={`Avatar de ${name}`}
                >
                  <span>{initials || 'IR'}</span>
                </div>
              )}
            </div>

            <div
              className="hero-visual__decoration"
              aria-hidden="true"
            >
              <Sparkles size={22} />
            </div>
          </div>

          <div className="hero-visual__identity">
            <span className="hero-visual__profile-name">
              {name}
            </span>

            <span className="hero-visual__profile-role">
              {role}
            </span>

            <span className="hero-visual__location">
              MÉXICO · REMOTO / HÍBRIDO
            </span>
          </div>

          <span className="hero-visual__status">
            DEV
          </span>

        </div>

        {/* Professional statistics */}
        <div className="hero-visual__stats">
          {DEFAULT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="hero-visual__stat"
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

      </article>

      {/* Executive summary */}
      <a
        href="#profile"
        className="hero-visual__summary"
        aria-label="Ver mi perfil profesional"
      >
        <div className="hero-visual__summary-icon">
          <Zap size={24} />
        </div>

        <div className="hero-visual__summary-content">
          <span className="hero-visual__summary-tag">
            RESUMEN · 30S
          </span>

          <strong>
            INGENIERÍA DE SOFTWARE ENFOCADA EN PRODUCCIÓN
          </strong>

          <p>
            Desarrollo backend, APIs, bases de datos y
            aplicaciones orientadas a resolver problemas reales.
          </p>
        </div>

        <ArrowUpRight
          className="hero-visual__summary-arrow"
          size={23}
        />
      </a>

      {/* Developer terminal */}
      <div className="hero-visual__terminal">

        <div className="hero-visual__terminal-header">
          <div className="hero-visual__terminal-dots">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-visual__terminal-title">
            <Terminal size={14} />
            <span>isai@devblog: ~</span>
          </div>

          <span className="hero-visual__terminal-label">
            ROLE: FULL STACK
          </span>
        </div>

        <div className="hero-visual__terminal-body">
          <div className="hero-visual__code-line">
            <span className="code-prompt">&gt;</span>
            <span className="code-keyword">const</span>
            <span className="code-variable"> developer</span>
            <span> = {'{'}</span>
          </div>

          <div className="hero-visual__code-line code-indent">
            <span className="code-property">name</span>
            <span>: </span>
            <span className="code-string">'Isaí Reyes'</span>
            <span>,</span>
          </div>

          <div className="hero-visual__code-line code-indent">
            <span className="code-property">backend</span>
            <span>: </span>
            <span className="code-string">'Java · Spring Boot'</span>
            <span>,</span>
          </div>

          <div className="hero-visual__code-line code-indent">
            <span className="code-property">frontend</span>
            <span>: </span>
            <span className="code-string">'React · TypeScript'</span>
            <span>,</span>
          </div>

          <div className="hero-visual__code-line code-indent">
            <span className="code-property">database</span>
            <span>: </span>
            <span className="code-string">'PostgreSQL'</span>
            <span>,</span>
          </div>

          <div className="hero-visual__code-line code-indent">
            <span className="code-property">focus</span>
            <span>: </span>
            <span className="code-string">'Software Engineering'</span>
          </div>

          <div className="hero-visual__code-line">
            <span>{'};'}</span>
          </div>
        </div>

        <div className="hero-visual__terminal-footer">
          <span>
            <span className="terminal-success">➜</span>
            {' '}~ construyendo soluciones...
          </span>

          <span className="terminal-cursor">_</span>
        </div>

      </div>

      {/* Technology footer */}
      {showFloatingCards && (
        <div className="hero-visual__technologies">
          {technologies.map((technology) => {
            const Icon = technology.icon;

            return (
              <div
                key={technology.name}
                className="hero-visual__technology"
              >
                <Icon size={16} aria-hidden="true" />
                <span>{technology.name}</span>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default HeroVisual;


import type { CSSProperties } from 'react';

import {
  ArrowUpRight,
  Brain,
  Code2,
  Database,
  Layers3,
  Server,
  Sparkles,
  Terminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import SkillLevel, {
  type SkillLevelType,
} from './SkillLevel';

import './SkillCategory.css';

export interface Skill {
  id: string;
  name: string;
  description?: string;
  level: SkillLevelType;
  icon?: LucideIcon;
  featured?: boolean;
}

export type SkillCategoryType =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'ai'
  | 'other';

interface SkillCategoryProps {
  title?: string;
  description?: string;
  category?: SkillCategoryType;
  skills?: Skill[];
  showDescriptions?: boolean;
  showLevels?: boolean;
  className?: string;
}

interface CategoryConfig {
  title: string;
  code: string;
  subtitle: string;
  description: string;
  focus: string;
  accent: string;
  symbol: string;
  icon: LucideIcon;
}

const categoryConfig: Record<SkillCategoryType, CategoryConfig> = {
  frontend: {
    title: 'Frontend Development',
    code: 'STACK.FE',
    subtitle: 'Interfaces que conectan ideas.',
    description:
      'Tecnologías enfocadas en construir experiencias digitales, interfaces dinámicas y aplicaciones web.',
    focus: 'UI / UX / COMPONENTS',
    accent: 'green',
    symbol: '</>',
    icon: Code2,
  },

  backend: {
    title: 'Backend Development',
    code: 'STACK.BE',
    subtitle: 'La lógica detrás del sistema.',
    description:
      'Herramientas para desarrollar servicios, APIs, reglas de negocio y sistemas robustos.',
    focus: 'APIs / SERVICES / LOGIC',
    accent: 'purple',
    symbol: '{ }',
    icon: Server,
  },

  database: {
    title: 'Bases de datos',
    code: 'STACK.DB',
    subtitle: 'Los datos también tienen arquitectura.',
    description:
      'Tecnologías para modelar, consultar, organizar y administrar información.',
    focus: 'SQL / MODELING / STORAGE',
    accent: 'cyan',
    symbol: 'DB',
    icon: Database,
  },

  devops: {
    title: 'DevOps y herramientas',
    code: 'STACK.OPS',
    subtitle: 'Preparar, integrar y desplegar.',
    description:
      'Herramientas que facilitan el control de versiones, los entornos de ejecución y la colaboración.',
    focus: 'GIT / DOCKER / ENVIRONMENTS',
    accent: 'yellow',
    symbol: '>_',
    icon: Wrench,
  },

  ai: {
    title: 'Inteligencia artificial',
    code: 'STACK.AI',
    subtitle: 'Explorar más allá de lo convencional.',
    description:
      'Conocimientos enfocados en aprendizaje automático, visión artificial y redes neuronales.',
    focus: 'ML / VISION / DEEP LEARNING',
    accent: 'pink',
    symbol: 'AI',
    icon: Brain,
  },

  other: {
    title: 'Otras habilidades',
    code: 'STACK.EXTRA',
    subtitle: 'Pensamiento que impulsa soluciones.',
    description:
      'Habilidades complementarias que forman parte de mi proceso de desarrollo.',
    focus: 'ANALYSIS / LOGIC / REASONING',
    accent: 'purple',
    symbol: '∞',
    icon: Layers3,
  },
};

const defaultSkills: Record<SkillCategoryType, Skill[]> = {
  frontend: [
    {
      id: 'react',
      name: 'React',
      level: 'advanced',
      description:
        'Desarrollo de interfaces mediante componentes reutilizables.',
      featured: true,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      level: 'advanced',
      description:
        'Tipado estático y desarrollo de aplicaciones escalables.',
    },
    {
      id: 'html-css',
      name: 'HTML y CSS',
      level: 'advanced',
      description:
        'Estructuración y diseño de interfaces web.',
    },
  ],

  backend: [
    {
      id: 'java',
      name: 'Java',
      level: 'advanced',
      description:
        'Desarrollo de aplicaciones y servicios backend.',
      featured: true,
    },
    {
      id: 'spring-boot',
      name: 'Spring Boot',
      level: 'advanced',
      description:
        'Construcción de APIs y aplicaciones empresariales.',
    },
    {
      id: 'node-express',
      name: 'Node.js y Express',
      level: 'intermediate',
      description:
        'Desarrollo de servicios y aplicaciones con JavaScript.',
    },
  ],

  database: [
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      level: 'advanced',
      description:
        'Modelado, consultas y administración de bases de datos relacionales.',
      featured: true,
    },
    {
      id: 'mysql',
      name: 'MySQL',
      level: 'intermediate',
      description:
        'Gestión de información mediante bases de datos SQL.',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      level: 'intermediate',
      description:
        'Persistencia de información mediante documentos.',
    },
  ],

  devops: [
    {
      id: 'git-github',
      name: 'Git y GitHub',
      level: 'advanced',
      description:
        'Control de versiones y colaboración en proyectos.',
    },
    {
      id: 'docker',
      name: 'Docker',
      level: 'intermediate',
      description:
        'Contenerización y preparación de entornos de ejecución.',
    },
    {
      id: 'linux',
      name: 'Linux',
      level: 'intermediate',
      description:
        'Uso de herramientas y comandos de administración.',
    },
  ],

  ai: [
    {
      id: 'machine-learning',
      name: 'Machine Learning',
      level: 'intermediate',
      description:
        'Fundamentos de modelos de aprendizaje automático.',
    },
    {
      id: 'computer-vision',
      name: 'Computer Vision',
      level: 'intermediate',
      description:
        'Procesamiento y análisis de imágenes mediante algoritmos.',
    },
    {
      id: 'deep-learning',
      name: 'Deep Learning',
      level: 'beginner',
      description:
        'Estudio de redes neuronales y modelos profundos.',
    },
  ],

  other: [
    {
      id: 'problem-solving',
      name: 'Resolución de problemas',
      level: 'advanced',
      description:
        'Análisis y solución de desafíos técnicos.',
    },
  ],
};

const categoryIcons: Record<SkillCategoryType, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  devops: Wrench,
  ai: Brain,
  other: Layers3,
};

export default function SkillCategory({
  title,
  description,
  category = 'other',
  skills,
  showDescriptions = true,
  showLevels = true,
  className = '',
}: SkillCategoryProps) {
  const config = categoryConfig[category];
  const Icon = categoryIcons[category];

  const categorySkills = skills ?? defaultSkills[category];

  const featuredSkill = categorySkills.find((skill) => skill.featured);

  const regularSkills = categorySkills.filter(
    (skill) => !skill.featured,
  );

  const heading = title ?? config.title;
  const subtitle = description ?? config.description;

  const classes = [
    'skill-category',
    `skill-category--${category}`,
    `skill-category--${config.accent}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderSkillIcon = (
    skill: Skill,
    size = 19,
  ) => {
    const SkillIcon = skill.icon ?? Icon;

    return <SkillIcon size={size} strokeWidth={1.8} />;
  };

  const renderSkillLevel = (skill: Skill) => {
    if (!showLevels) return null;

    return (
      <div className="skill-category__level">
        <SkillLevel level={skill.level} />
      </div>
    );
  };

  const renderSkill = (skill: Skill, index: number) => {
    const style = {
      '--skill-index': index,
    } as CSSProperties;

    return (
      <article
        key={skill.id}
        className="skill-category__item"
        style={style}
      >
        <div className="skill-category__item-number">
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className="skill-category__item-icon">
          {renderSkillIcon(skill)}
        </div>

        <div className="skill-category__item-info">
          <h4 className="skill-category__item-name">
            {skill.name}
          </h4>

          {showDescriptions && skill.description && (
            <p className="skill-category__item-description">
              {skill.description}
            </p>
          )}
        </div>

        {renderSkillLevel(skill)}

        <ArrowUpRight
          className="skill-category__item-arrow"
          size={17}
        />
      </article>
    );
  };

  return (
    <section
      className={classes}
      aria-label={heading}
    >
      {/* Cabecera de la categoría */}
      <header className="skill-category__header">
        <div className="skill-category__header-main">
          <div className="skill-category__eyebrow">
            <span className="skill-category__status-dot" />
            <span>{config.code}</span>
            <span className="skill-category__eyebrow-divider">/</span>
            <span>TECHNOLOGY MATRIX</span>
          </div>

          <div className="skill-category__heading">
            <div className="skill-category__icon">
              <Icon size={27} strokeWidth={1.7} />
            </div>

            <div>
              <h3 className="skill-category__title">
                {heading}
                <span>.</span>
              </h3>

              <p className="skill-category__subtitle">
                {config.subtitle}
              </p>
            </div>
          </div>

          <p className="skill-category__description">
            {subtitle}
          </p>

          <div className="skill-category__focus">
            <span>TECH FOCUS</span>
            <span>{config.focus}</span>
          </div>
        </div>

        {/* Gráfico decorativo */}
        <div className="skill-category__visual" aria-hidden="true">
          <div className="skill-category__visual-orbit" />

          <div className="skill-category__visual-core">
            <span>{config.symbol}</span>
          </div>

          <span className="skill-category__visual-plus">+</span>
          <span className="skill-category__visual-star">✳</span>

          <div className="skill-category__visual-caption">
            KNOWLEDGE
            <br />
            IN PROGRESS
          </div>
        </div>

        <div className="skill-category__header-bottom">
          <div className="skill-category__count">
            <strong>
              {String(categorySkills.length).padStart(2, '0')}
            </strong>
            <span>TECHNOLOGIES</span>
          </div>

          <div className="skill-category__header-line" />

          <span className="skill-category__header-label">
            SKILL INVENTORY
            <Terminal size={15} />
          </span>
        </div>
      </header>

      {categorySkills.length > 0 ? (
        <>
          {/* Tecnología destacada */}
          {featuredSkill && (
            <div className="skill-category__featured-section">
              <div className="skill-category__section-label">
                <Sparkles size={15} />
                <span>CORE TECHNOLOGY / DESTACADA</span>
              </div>

              <article className="skill-category__featured">
                <div className="skill-category__featured-main">
                  <div className="skill-category__featured-top">
                    <span>PRIMARY SKILL</span>
                    <span>{config.code}.01</span>
                  </div>

                  <div className="skill-category__featured-content">
                    <div className="skill-category__featured-icon">
                      {renderSkillIcon(featuredSkill, 33)}
                    </div>

                    <div>
                      <h4 className="skill-category__featured-name">
                        {featuredSkill.name}
                      </h4>

                      {showDescriptions && featuredSkill.description && (
                        <p className="skill-category__featured-description">
                          {featuredSkill.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {renderSkillLevel(featuredSkill)}
                </div>

                <div className="skill-category__featured-aside">
                  <span className="skill-category__featured-symbol">
                    {config.symbol}
                  </span>

                  <span>CORE</span>
                  <strong>01</strong>
                  <small>TECH STACK</small>
                </div>
              </article>
            </div>
          )}

          {/* Inventario de tecnologías */}
          {regularSkills.length > 0 && (
            <div className="skill-category__collection">
              <div className="skill-category__collection-header">
                <div>
                  <span>TECHNOLOGY INDEX</span>
                  <h4>Stack complementario</h4>
                </div>

                <span className="skill-category__collection-count">
                  {String(regularSkills.length).padStart(2, '0')} ITEMS
                </span>
              </div>

              <div className="skill-category__list">
                {regularSkills.map((skill, index) =>
                  renderSkill(skill, index + 2),
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="skill-category__empty" role="status">
          No hay habilidades registradas en esta categoría.
        </p>
      )}

      <footer className="skill-category__footer">
        <div className="skill-category__footer-icon">
          <Icon size={19} />
        </div>

        <div className="skill-category__footer-copy">
          <strong>{config.code}</strong>
          <span>TECHNOLOGY KNOWLEDGE BASE</span>
        </div>

        <div className="skill-category__footer-line" />

        <span className="skill-category__footer-symbol">
          {config.symbol}
        </span>
      </footer>
    </section>
  );
}


import {
  Brain,
  Code2,
  Database,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import SkillLevel, {
  type SkillLevelType,
} from './SkillLevel';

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

const categoryIcons: Record<SkillCategoryType, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  devops: Wrench,
  ai: Brain,
  other: Code2,
};

const defaultSkills: Record<SkillCategoryType, Skill[]> = {
  frontend: [
    {
      id: 'react',
      name: 'React',
      level: 'advanced',
      description: 'Desarrollo de interfaces mediante componentes reutilizables.',
      featured: true,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      level: 'advanced',
      description: 'Tipado estático y desarrollo de aplicaciones escalables.',
    },
    {
      id: 'html-css',
      name: 'HTML y CSS',
      level: 'advanced',
      description: 'Estructuración y diseño de interfaces web.',
    },
  ],

  backend: [
    {
      id: 'java',
      name: 'Java',
      level: 'advanced',
      description: 'Desarrollo de aplicaciones y servicios backend.',
      featured: true,
    },
    {
      id: 'spring-boot',
      name: 'Spring Boot',
      level: 'advanced',
      description: 'Construcción de APIs y aplicaciones empresariales.',
    },
    {
      id: 'node-express',
      name: 'Node.js y Express',
      level: 'intermediate',
      description: 'Desarrollo de servicios y aplicaciones con JavaScript.',
    },
  ],

  database: [
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      level: 'advanced',
      description: 'Modelado, consultas y administración de bases de datos relacionales.',
      featured: true,
    },
    {
      id: 'mysql',
      name: 'MySQL',
      level: 'intermediate',
      description: 'Gestión de información mediante bases de datos SQL.',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      level: 'intermediate',
      description: 'Persistencia de información mediante documentos.',
    },
  ],

  devops: [
    {
      id: 'git-github',
      name: 'Git y GitHub',
      level: 'advanced',
      description: 'Control de versiones y colaboración en proyectos.',
    },
    {
      id: 'docker',
      name: 'Docker',
      level: 'intermediate',
      description: 'Contenerización y preparación de entornos de ejecución.',
    },
    {
      id: 'linux',
      name: 'Linux',
      level: 'intermediate',
      description: 'Uso de herramientas y comandos de administración.',
    },
  ],

  ai: [
    {
      id: 'machine-learning',
      name: 'Machine Learning',
      level: 'intermediate',
      description: 'Fundamentos de modelos de aprendizaje automático.',
    },
    {
      id: 'computer-vision',
      name: 'Computer Vision',
      level: 'intermediate',
      description: 'Procesamiento y análisis de imágenes mediante algoritmos.',
    },
    {
      id: 'deep-learning',
      name: 'Deep Learning',
      level: 'beginner',
      description: 'Estudio de redes neuronales y modelos profundos.',
    },
  ],

  other: [
    {
      id: 'problem-solving',
      name: 'Resolución de problemas',
      level: 'advanced',
      description: 'Análisis y solución de desafíos técnicos.',
    },
  ],
};

const categoryTitles: Record<SkillCategoryType, string> = {
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  database: 'Bases de datos',
  devops: 'DevOps y herramientas',
  ai: 'Inteligencia artificial',
  other: 'Otras habilidades',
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
  const Icon = categoryIcons[category];
  const categorySkills = skills ?? defaultSkills[category];

  const classes = [
    'skill-category',
    `skill-category--${category}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={classes}
      aria-label={title ?? categoryTitles[category]}
    >
      <header className="skill-category__header">
        <div className="skill-category__icon" aria-hidden="true">
          <Icon size={21} strokeWidth={1.8} />
        </div>

        <div className="skill-category__heading">
          <h3 className="skill-category__title">
            {title ?? categoryTitles[category]}
          </h3>

          {description && (
            <p className="skill-category__description">
              {description}
            </p>
          )}
        </div>

        <span className="skill-category__count">
          {categorySkills.length}
          <span className="skill-category__count-label"> habilidades</span>
        </span>
      </header>

      {categorySkills.length > 0 ? (
        <ul className="skill-category__list">
          {categorySkills.map((skill) => {
            const SkillIcon = skill.icon;

            return (
              <li
                key={skill.id}
                className={[
                  'skill-category__item',
                  skill.featured ? 'skill-category__item--featured' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="skill-category__item-content">
                  {SkillIcon && (
                    <span className="skill-category__item-icon">
                      <SkillIcon size={17} />
                    </span>
                  )}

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
                </div>

                {showLevels && (
                  <SkillLevel level={skill.level} />
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="skill-category__empty">
          No hay habilidades registradas en esta categoría.
        </p>
      )}
    </section>
  );
}

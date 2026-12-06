
import {
  Code2,
  Database,
  BrainCircuit,
  Container,
  Sparkles,
  Layers3,
} from 'lucide-react';

import TechnologyCard, {
  type Technology,
} from './TechnologyCard';

import type { StackCategoryType } from './StackCategory';

import './TechnologyGrid.css';

interface TechnologyGridProps {
  category: StackCategoryType;
  technologies?: Technology[];
  showDescriptions?: boolean;
  showLevels?: boolean;
  showCategories?: boolean;
  showWebsiteLinks?: boolean;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

const defaultTechnologies: Technology[] = [
  // FRONTEND
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    description: 'Biblioteca para construir interfaces de usuario.',
    websiteUrl: 'https://react.dev/',
    featured: true,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    description: 'Framework de React para aplicaciones web.',
    websiteUrl: 'https://nextjs.org/',
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    description: 'Framework progresivo para interfaces web.',
    websiteUrl: 'https://vuejs.org/',
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    description: 'Framework para aplicaciones web estructuradas.',
    websiteUrl: 'https://angular.dev/',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    description: 'JavaScript con un sistema de tipos estático.',
    websiteUrl: 'https://www.typescriptlang.org/',
    featured: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    description: 'Lenguaje de programación para aplicaciones web.',
    websiteUrl: 'https://developer.mozilla.org/docs/Web/JavaScript',
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'frontend',
    description: 'Lenguaje de marcado para estructurar páginas web.',
    websiteUrl: 'https://developer.mozilla.org/docs/Web/HTML',
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'frontend',
    description: 'Estilos y diseño de interfaces web.',
    websiteUrl: 'https://developer.mozilla.org/docs/Web/CSS',
  },

  // BACKEND
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    description: 'Lenguaje orientado a objetos para aplicaciones backend.',
    websiteUrl: 'https://www.java.com/',
    featured: true,
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'backend',
    description: 'Framework para desarrollar aplicaciones Java.',
    websiteUrl: 'https://spring.io/projects/spring-boot',
    featured: true,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    description: 'Entorno de ejecución de JavaScript.',
    websiteUrl: 'https://nodejs.org/',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    description: 'Framework minimalista para aplicaciones Node.js.',
    websiteUrl: 'https://expressjs.com/',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    description: 'Lenguaje versátil para desarrollo y automatización.',
    websiteUrl: 'https://www.python.org/',
    featured: true,
  },

  // DATABASES
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    description: 'Sistema de gestión de bases de datos relacional.',
    websiteUrl: 'https://www.postgresql.org/',
    featured: true,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    description: 'Sistema de gestión de bases de datos SQL.',
    websiteUrl: 'https://www.mysql.com/',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    description: 'Base de datos documental NoSQL.',
    websiteUrl: 'https://www.mongodb.com/',
  },

  // DEVOPS AND TOOLS
  {
    id: 'git',
    name: 'Git',
    category: 'devops',
    description: 'Sistema distribuido de control de versiones.',
    websiteUrl: 'https://git-scm.com/',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'devops',
    description: 'Plataforma para alojar y colaborar en proyectos.',
    websiteUrl: 'https://github.com/',
    featured: true,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    description: 'Plataforma para contenedores de aplicaciones.',
    websiteUrl: 'https://www.docker.com/',
  },
  {
    id: 'maven',
    name: 'Apache Maven',
    category: 'devops',
    description: 'Herramienta de gestión y construcción de proyectos Java.',
    websiteUrl: 'https://maven.apache.org/',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'devops',
    description: 'Sistema operativo utilizado en entornos de desarrollo.',
    websiteUrl: 'https://www.linux.org/',
  },

  // ARTIFICIAL INTELLIGENCE
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'ai',
    description: 'Modelos que aprenden patrones a partir de datos.',
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    category: 'ai',
    description: 'Procesamiento e interpretación de imágenes.',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    category: 'ai',
    description: 'Modelos de aprendizaje profundo basados en redes neuronales.',
  },
];

const categoryConfig: Record<
  StackCategoryType,
  {
    label: string;
    eyebrow: string;
    description: string;
    icon: typeof Code2;
    symbol: string;
    color: string;
  }
> = {
  frontend: {
    label: 'Frontend',
    eyebrow: 'INTERFACES & EXPERIENCIA',
    description: 'Tecnologías para construir experiencias digitales modernas.',
    icon: Code2,
    symbol: '✳',
    color: '#B2E85A',
  },
  backend: {
    label: 'Backend',
    eyebrow: 'LÓGICA & SERVICIOS',
    description: 'Herramientas para desarrollar servicios y aplicaciones robustas.',
    icon: Layers3,
    symbol: '{ }',
    color: '#A788F6',
  },
  database: {
    label: 'Bases de datos',
    eyebrow: 'DATOS & PERSISTENCIA',
    description: 'Sistemas para almacenar, consultar y gestionar información.',
    icon: Database,
    symbol: '◉',
    color: '#69DDF3',
  },
  devops: {
    label: 'DevOps y herramientas',
    eyebrow: 'FLUJO & DESPLIEGUE',
    description: 'Herramientas para automatizar y administrar proyectos.',
    icon: Container,
    symbol: '⌘',
    color: '#F2C75C',
  },
  ai: {
    label: 'Inteligencia artificial',
    eyebrow: 'MODELOS & APRENDIZAJE',
    description: 'Tecnologías enfocadas en modelos inteligentes y visión artificial.',
    icon: BrainCircuit,
    symbol: '✧',
    color: '#F77F98',
  },
  other: {
    label: 'Otros',
    eyebrow: 'TECNOLOGÍAS ADICIONALES',
    description: 'Otras herramientas y tecnologías de mi entorno de desarrollo.',
    icon: Sparkles,
    symbol: '✦',
    color: '#ECECEC',
  },
};

function TechnologyGrid({
  category,
  technologies = defaultTechnologies,
  showDescriptions = true,
  showLevels = false,
  showCategories = false,
  showWebsiteLinks = true,
  columns = 4,
  className = '',
}: TechnologyGridProps) {
  const filteredTechnologies = technologies.filter(
    (technology) => technology.category === category,
  );

  const config = categoryConfig[category];
  const CategoryIcon = config.icon;

  return (
    <section
      className={[
        'technology-group',
        `technology-group--${category}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--group-color': config.color } as React.CSSProperties}
      aria-labelledby={`technology-group-${category}`}
    >
      <header className="technology-group__header">
        <div className="technology-group__identity">
          <div className="technology-group__icon">
            <CategoryIcon size={25} strokeWidth={2.2} />
          </div>

          <div className="technology-group__titles">
            <span className="technology-group__eyebrow">
              {config.eyebrow}
            </span>

            <h3
              id={`technology-group-${category}`}
              className="technology-group__title"
            >
              {config.label}
            </h3>

            <p className="technology-group__description">
              {config.description}
            </p>
          </div>
        </div>

        <div className="technology-group__counter">
          <span className="technology-group__counter-number">
            {String(filteredTechnologies.length).padStart(2, '0')}
          </span>
          <span className="technology-group__counter-label">
            Tecnologías
          </span>
        </div>

        <span className="technology-group__symbol" aria-hidden="true">
          {config.symbol}
        </span>
      </header>

      <div
        className={[
          'stack-section__grid',
          'technology-grid',
          `technology-grid--${columns}`,
        ].join(' ')}
        aria-label={`Tecnologías de ${config.label}`}
      >
        {filteredTechnologies.length > 0 ? (
          filteredTechnologies.map((technology) => (
            <TechnologyCard
              key={technology.id}
              technology={technology}
              showDescription={showDescriptions}
              showLevel={showLevels}
              showCategory={showCategories}
              showWebsiteLink={showWebsiteLinks}
            />
          ))
        ) : (
          <div className="technology-grid__empty">
            <Sparkles size={28} />
            <p>No hay tecnologías registradas en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TechnologyGrid;


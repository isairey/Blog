
import type { Technology } from '../types/technology.types';

/**
 * DevBlog - Technologies
 *
 * Centralized technology information.
 *
 * @module data/technologies
 * @author Isai Reyes
 */

export const technologies: Technology[] = [
  /* ============================================
     FRONTEND - LANGUAGES
  ============================================ */

  {
    id: 'javascript',
    name: 'JavaScript',
    slug: 'javascript',
    description:
      'Lenguaje de programación utilizado para desarrollar aplicaciones web dinámicas e interactivas.',
    category: 'language',
    icon: {
      name: 'javascript',
      alt: 'JavaScript',
    },
    experience: {
      level: 'intermediate',
      status: 'experienced',
      description: 'Desarrollo de aplicaciones web y lógica del lado del cliente.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      documentation: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    },
    color: '#F7DF1E',
    featured: true,
    order: 1,
  },

  {
    id: 'typescript',
    name: 'TypeScript',
    slug: 'typescript',
    description:
      'Superset de JavaScript que incorpora tipado estático para desarrollar aplicaciones más robustas y mantenibles.',
    category: 'language',
    icon: {
      name: 'typescript',
      alt: 'TypeScript',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo de aplicaciones frontend y backend con tipado estático.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.typescriptlang.org/',
      documentation: 'https://www.typescriptlang.org/docs/',
    },
    color: '#3178C6',
    featured: true,
    order: 2,
  },

  {
    id: 'java',
    name: 'Java',
    slug: 'java',
    description:
      'Lenguaje de programación orientado a objetos utilizado en aplicaciones empresariales y sistemas backend.',
    category: 'language',
    icon: {
      name: 'java',
      alt: 'Java',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Programación orientada a objetos y desarrollo de aplicaciones backend.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.java.com/',
      documentation: 'https://docs.oracle.com/en/java/',
    },
    color: '#E76F00',
    featured: true,
    order: 3,
  },

  {
    id: 'python',
    name: 'Python',
    slug: 'python',
    description:
      'Lenguaje versátil utilizado en automatización, desarrollo backend, análisis de datos e inteligencia artificial.',
    category: 'language',
    icon: {
      name: 'python',
      alt: 'Python',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo backend, automatización y experimentación con inteligencia artificial.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.python.org/',
      documentation: 'https://docs.python.org/3/',
    },
    color: '#3776AB',
    featured: true,
    order: 4,
  },

  /* ============================================
     FRONTEND - FRAMEWORKS AND LIBRARIES
  ============================================ */

  {
    id: 'react',
    name: 'React',
    slug: 'react',
    description:
      'Biblioteca de JavaScript para construir interfaces de usuario mediante componentes reutilizables.',
    category: 'library',
    icon: {
      name: 'react',
      alt: 'React',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Construcción de interfaces modernas mediante componentes y hooks.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://react.dev/',
      documentation: 'https://react.dev/learn',
    },
    color: '#61DAFB',
    featured: true,
    order: 5,
  },

  {
    id: 'nextjs',
    name: 'Next.js',
    slug: 'nextjs',
    description:
      'Framework de React para desarrollar aplicaciones web con renderizado del lado del servidor y generación estática.',
    category: 'framework',
    icon: {
      name: 'nextjs',
      alt: 'Next.js',
    },
    experience: {
      level: 'intermediate',
      status: 'learning',
      description: 'Exploración de arquitecturas modernas para aplicaciones React.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://nextjs.org/',
      documentation: 'https://nextjs.org/docs',
    },
    color: '#000000',
    featured: true,
    order: 6,
  },

  {
    id: 'vue',
    name: 'Vue.js',
    slug: 'vue',
    description:
      'Framework progresivo de JavaScript para desarrollar interfaces de usuario y aplicaciones web.',
    category: 'framework',
    icon: {
      name: 'vue',
      alt: 'Vue.js',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo de interfaces y aplicaciones mediante componentes.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://vuejs.org/',
      documentation: 'https://vuejs.org/guide/introduction.html',
    },
    color: '#4FC08D',
    featured: true,
    order: 7,
  },

  {
    id: 'angular',
    name: 'Angular',
    slug: 'angular',
    description:
      'Framework de desarrollo frontend basado en TypeScript para construir aplicaciones web estructuradas.',
    category: 'framework',
    icon: {
      name: 'angular',
      alt: 'Angular',
    },
    experience: {
      level: 'beginner',
      status: 'learning',
      description: 'Aprendizaje de componentes, servicios, módulos y arquitectura Angular.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://angular.dev/',
      documentation: 'https://angular.dev/overview',
    },
    color: '#DD0031',
    featured: false,
    order: 8,
  },

  {
    id: 'html5',
    name: 'HTML5',
    slug: 'html5',
    description:
      'Lenguaje de marcado estándar para estructurar el contenido de aplicaciones y sitios web.',
    category: 'language',
    icon: {
      name: 'html5',
      alt: 'HTML5',
    },
    experience: {
      level: 'advanced',
      status: 'experienced',
      description: 'Estructuración semántica y accesible de interfaces web.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://html.spec.whatwg.org/',
      documentation: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    },
    color: '#E34F26',
    featured: false,
    order: 9,
  },

  {
    id: 'css3',
    name: 'CSS3',
    slug: 'css3',
    description:
      'Tecnología utilizada para diseñar interfaces web, layouts responsivos y animaciones.',
    category: 'language',
    icon: {
      name: 'css3',
      alt: 'CSS3',
    },
    experience: {
      level: 'intermediate',
      status: 'experienced',
      description: 'Diseño responsivo, Flexbox, Grid y animaciones.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.w3.org/Style/CSS/',
      documentation: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    },
    color: '#1572B6',
    featured: false,
    order: 10,
  },

  /* ============================================
     BACKEND - FRAMEWORKS AND RUNTIMES
  ============================================ */

  {
    id: 'spring-boot',
    name: 'Spring Boot',
    slug: 'spring-boot',
    description:
      'Framework de Java para desarrollar aplicaciones backend, servicios REST y sistemas empresariales.',
    category: 'framework',
    icon: {
      name: 'spring',
      alt: 'Spring Boot',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo de APIs REST, servicios y aplicaciones backend.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://spring.io/projects/spring-boot',
      documentation: 'https://docs.spring.io/spring-boot/index.html',
    },
    color: '#6DB33F',
    featured: true,
    order: 11,
  },

  {
    id: 'nodejs',
    name: 'Node.js',
    slug: 'nodejs',
    description:
      'Entorno de ejecución de JavaScript para desarrollar aplicaciones y servicios del lado del servidor.',
    category: 'platform',
    icon: {
      name: 'nodejs',
      alt: 'Node.js',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo de servicios backend y APIs.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://nodejs.org/',
      documentation: 'https://nodejs.org/docs/latest/api/',
    },
    color: '#339933',
    featured: true,
    order: 12,
  },

  {
    id: 'express',
    name: 'Express.js',
    slug: 'express',
    description:
      'Framework minimalista de Node.js para crear servidores web y APIs REST.',
    category: 'framework',
    icon: {
      name: 'express',
      alt: 'Express.js',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Creación de endpoints, middleware y servicios HTTP.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://expressjs.com/',
      documentation: 'https://expressjs.com/en/guide/routing.html',
    },
    color: '#555555',
    featured: false,
    order: 13,
  },

  {
    id: 'fastapi',
    name: 'FastAPI',
    slug: 'fastapi',
    description:
      'Framework moderno de Python para desarrollar APIs de alto rendimiento con validación de datos.',
    category: 'framework',
    icon: {
      name: 'fastapi',
      alt: 'FastAPI',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Desarrollo de APIs y servicios backend con Python.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://fastapi.tiangolo.com/',
      documentation: 'https://fastapi.tiangolo.com/tutorial/',
    },
    color: '#009688',
    featured: true,
    order: 14,
  },

  /* ============================================
     DATABASES
  ============================================ */

  {
    id: 'postgresql',
    name: 'PostgreSQL',
    slug: 'postgresql',
    description:
      'Sistema de gestión de bases de datos relacional, reconocido por su robustez y extensibilidad.',
    category: 'database',
    icon: {
      name: 'postgresql',
      alt: 'PostgreSQL',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Diseño de esquemas, consultas SQL y administración de bases de datos.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.postgresql.org/',
      documentation: 'https://www.postgresql.org/docs/',
    },
    color: '#4169E1',
    featured: true,
    order: 15,
  },

  {
    id: 'mysql',
    name: 'MySQL',
    slug: 'mysql',
    description:
      'Sistema de gestión de bases de datos relacional utilizado en aplicaciones web y empresariales.',
    category: 'database',
    icon: {
      name: 'mysql',
      alt: 'MySQL',
    },
    experience: {
      level: 'intermediate',
      status: 'experienced',
      description: 'Modelado relacional y consultas SQL.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.mysql.com/',
      documentation: 'https://dev.mysql.com/doc/',
    },
    color: '#4479A1',
    featured: false,
    order: 16,
  },

  {
    id: 'mongodb',
    name: 'MongoDB',
    slug: 'mongodb',
    description:
      'Base de datos NoSQL orientada a documentos para almacenar información en estructuras flexibles.',
    category: 'database',
    icon: {
      name: 'mongodb',
      alt: 'MongoDB',
    },
    experience: {
      level: 'beginner',
      status: 'learning',
      description: 'Exploración de bases de datos documentales y consultas NoSQL.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.mongodb.com/',
      documentation: 'https://www.mongodb.com/docs/',
    },
    color: '#47A248',
    featured: false,
    order: 17,
  },

  {
    id: 'firebase',
    name: 'Firebase',
    slug: 'firebase',
    description:
      'Plataforma de Google que proporciona servicios backend, autenticación, almacenamiento y bases de datos.',
    category: 'platform',
    icon: {
      name: 'firebase',
      alt: 'Firebase',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Integración de servicios backend y autenticación en aplicaciones.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://firebase.google.com/',
      documentation: 'https://firebase.google.com/docs',
    },
    color: '#FFCA28',
    featured: true,
    order: 18,
  },

  /* ============================================
     ARTIFICIAL INTELLIGENCE
  ============================================ */

  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    slug: 'scikit-learn',
    description:
      'Biblioteca de Python para aprendizaje automático, procesamiento de datos y construcción de modelos predictivos.',
    category: 'artificial_intelligence',
    icon: {
      name: 'scikit-learn',
      alt: 'Scikit-learn',
    },
    experience: {
      level: 'beginner',
      status: 'learning',
      description: 'Experimentación con algoritmos de Machine Learning.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://scikit-learn.org/',
      documentation: 'https://scikit-learn.org/stable/user_guide.html',
    },
    color: '#F7931E',
    featured: true,
    order: 19,
  },

  {
    id: 'opencv',
    name: 'OpenCV',
    slug: 'opencv',
    description:
      'Biblioteca especializada en visión artificial y procesamiento de imágenes y videos.',
    category: 'artificial_intelligence',
    icon: {
      name: 'opencv',
      alt: 'OpenCV',
    },
    experience: {
      level: 'beginner',
      status: 'learning',
      description: 'Exploración de procesamiento de imágenes y Computer Vision.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://opencv.org/',
      documentation: 'https://docs.opencv.org/',
    },
    color: '#5C3EE8',
    featured: true,
    order: 20,
  },

  /* ============================================
     DEVELOPMENT TOOLS
  ============================================ */

  {
    id: 'git',
    name: 'Git',
    slug: 'git',
    description:
      'Sistema de control de versiones distribuido para administrar cambios y colaborar en proyectos de software.',
    category: 'tool',
    icon: {
      name: 'git',
      alt: 'Git',
    },
    experience: {
      level: 'intermediate',
      status: 'experienced',
      description: 'Control de versiones, ramas, commits y colaboración mediante repositorios.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://git-scm.com/',
      documentation: 'https://git-scm.com/doc',
    },
    color: '#F05032',
    featured: true,
    order: 21,
  },

  {
    id: 'docker',
    name: 'Docker',
    slug: 'docker',
    description:
      'Plataforma para crear, ejecutar y administrar aplicaciones mediante contenedores.',
    category: 'devops',
    icon: {
      name: 'docker',
      alt: 'Docker',
    },
    experience: {
      level: 'beginner',
      status: 'learning',
      description: 'Aprendizaje de contenedores y entornos reproducibles.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://www.docker.com/',
      documentation: 'https://docs.docker.com/',
    },
    color: '#2496ED',
    featured: false,
    order: 22,
  },

  {
    id: 'vite',
    name: 'Vite',
    slug: 'vite',
    description:
      'Herramienta de construcción frontend que proporciona un entorno de desarrollo rápido y optimizado.',
    category: 'tool',
    icon: {
      name: 'vite',
      alt: 'Vite',
    },
    experience: {
      level: 'intermediate',
      status: 'active',
      description: 'Configuración y desarrollo de proyectos frontend modernos.',
    },
    statistics: {
      projectsUsed: 0,
    },
    links: {
      official: 'https://vite.dev/',
      documentation: 'https://vite.dev/guide/',
    },
    color: '#646CFF',
    featured: false,
    order: 23,
  },
];

export default technologies;

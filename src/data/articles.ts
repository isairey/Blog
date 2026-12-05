
/**
 * DevSnow - Articles Data
 *
 * Centralized data for technical blog publications.
 *
 * @module data/articles
 * @author Isai Reyes
 */

import {
  ArticleFormat,
  ArticleStatus,
  type Article,
  type ArticleCategory,
  type ArticleTag,
} from '../types/article.types';

// ==========================================
// ARTICLE CATEGORIES
// ==========================================

export const articleCategories: ArticleCategory[] = [
  {
    id: 'backend',
    name: 'Backend Development',
    slug: 'backend',
    description: 'Desarrollo de aplicaciones y servicios backend.',
    color: '#2563eb',
    icon: 'server',
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    slug: 'frontend',
    description: 'Desarrollo de interfaces y aplicaciones web.',
    color: '#0891b2',
    icon: 'monitor',
  },
  {
    id: 'software-engineering',
    name: 'Ingeniería de Software',
    slug: 'software-engineering',
    description: 'Arquitectura, patrones y buenas prácticas.',
    color: '#7c3aed',
    icon: 'code',
  },
  {
    id: 'databases',
    name: 'Bases de Datos',
    slug: 'databases',
    description: 'Diseño, administración y optimización de datos.',
    color: '#059669',
    icon: 'database',
  },
  {
    id: 'devops',
    name: 'DevOps',
    slug: 'devops',
    description: 'Infraestructura, contenedores y despliegue.',
    color: '#d97706',
    icon: 'container',
  },
  {
    id: 'artificial-intelligence',
    name: 'Inteligencia Artificial',
    slug: 'artificial-intelligence',
    description: 'Machine Learning y sistemas inteligentes.',
    color: '#9333ea',
    icon: 'brain',
  },
  {
    id: 'robotics',
    name: 'Robótica',
    slug: 'robotics',
    description: 'Robótica, electrónica y automatización.',
    color: '#dc2626',
    icon: 'bot',
  },
];

// ==========================================
// ARTICLE TAGS
// ==========================================

export const articleTags: ArticleTag[] = [
  { id: 'java', name: 'Java', slug: 'java' },
  { id: 'spring-boot', name: 'Spring Boot', slug: 'spring-boot' },
  { id: 'typescript', name: 'TypeScript', slug: 'typescript' },
  { id: 'react', name: 'React', slug: 'react' },
  { id: 'postgresql', name: 'PostgreSQL', slug: 'postgresql' },
  { id: 'docker', name: 'Docker', slug: 'docker' },
  { id: 'rest-api', name: 'REST API', slug: 'rest-api' },
  { id: 'architecture', name: 'Arquitectura', slug: 'architecture' },
  { id: 'python', name: 'Python', slug: 'python' },
  { id: 'machine-learning', name: 'Machine Learning', slug: 'machine-learning' },
  { id: 'opencv', name: 'OpenCV', slug: 'opencv' },
  { id: 'clean-code', name: 'Clean Code', slug: 'clean-code' },
  { id: 'devops-tag', name: 'DevOps', slug: 'devops' },
  { id: 'cybersecurity', name: 'Ciberseguridad', slug: 'cybersecurity' },
];

// ==========================================
// ARTICLE AUTHOR
// ==========================================

export const articleAuthor = {
  id: 'isai-reyes',
  name: 'Isai Reyes Peña',
  username: 'DevSnow',
  avatar: '/images/avatar.png',
  role: 'Full Stack Developer',
  bio: 'Desarrollador de software enfocado en backend, arquitectura de software, inteligencia artificial y tecnologías web.',
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const getTags = (tagIds: string[]): ArticleTag[] => {
  return articleTags.filter((tag) => tagIds.includes(tag.id));
};

const getCategory = (categoryId: string): ArticleCategory => {
  const category = articleCategories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    throw new Error(`Categoría de artículo no encontrada: ${categoryId}`);
  }

  return category;
};

// ==========================================
// ARTICLES
// ==========================================

export const articles: Article[] = [
  {
    id: 'article-clean-architecture',
    title: 'Clean Architecture en el desarrollo Backend',
    slug: 'clean-architecture-backend',

    excerpt:
      'Principios de arquitectura limpia para construir aplicaciones backend mantenibles, escalables y organizadas.',

    content: {
      format: ArticleFormat.MARKDOWN,
      body: `
# Clean Architecture en el desarrollo Backend

Clean Architecture es un enfoque de diseño de software que busca separar las responsabilidades de una aplicación.

## Principios principales

- Separación de responsabilidades.
- Independencia del framework.
- Inversión de dependencias.
- Independencia de la infraestructura.
- Facilidad de pruebas.

## Conclusión

Una arquitectura bien diseñada permite que los sistemas evolucionen sin comprometer su mantenibilidad.
      `.trim(),
    },

    coverImage: {
      src: '/images/projects/clean-architecture.png',
      alt: 'Diagrama de arquitectura limpia de una aplicación backend',
    },

    author: articleAuthor,
    category: getCategory('software-engineering'),

    tags: getTags([
      'architecture',
      'clean-code',
      'rest-api',
    ]),

    status: ArticleStatus.DRAFT,
    featured: true,
    pinned: true,

    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      readingTime: 6,
    },

    seo: {
      title: 'Clean Architecture en Backend | DevBlog',
      description:
        'Conoce los principios de arquitectura limpia y su aplicación en proyectos backend.',
      keywords: [
        'Clean Architecture',
        'Backend',
        'SOLID',
        'Software Architecture',
      ],
    },

    createdAt: '2026-12-04T10:00:00.000Z',
    updatedAt: '2026-12-04T10:00:00.000Z',
    readingTime: 6,
    language: 'es',
  },

  {
    id: 'article-spring-boot',
    title: 'Construyendo APIs REST con Java y Spring Boot',
    slug: 'spring-boot-rest-api',

    excerpt:
      'Fundamentos para desarrollar servicios REST utilizando Java, Spring Boot y una arquitectura organizada por capas.',

    content: {
      format: ArticleFormat.MARKDOWN,
      body: `
# Construyendo APIs REST con Java y Spring Boot

Spring Boot permite desarrollar aplicaciones backend con una configuración simplificada.

## Componentes principales

- Controllers: reciben solicitudes HTTP.
- Services: implementan la lógica de negocio.
- Repositories: gestionan el acceso a datos.
- Entities: representan las entidades del dominio.
- DTOs: controlan la información intercambiada.

## Conclusión

Separar responsabilidades permite construir APIs más fáciles de mantener y ampliar.
      `.trim(),
    },

    coverImage: {
      src: '/images/projects/spring-boot.png',
      alt: 'Desarrollo de aplicaciones backend con Spring Boot',
    },

    author: articleAuthor,
    category: getCategory('backend'),

    tags: getTags([
      'java',
      'spring-boot',
      'rest-api',
      'architecture',
    ]),

    status: ArticleStatus.DRAFT,
    featured: true,

    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      readingTime: 8,
    },

    seo: {
      title: 'Java y Spring Boot: APIs REST | DevBlog',
      description:
        'Aprende los fundamentos del desarrollo de APIs REST con Java y Spring Boot.',
      keywords: [
        'Java',
        'Spring Boot',
        'REST API',
        'Backend',
      ],
    },

    createdAt: '2026-12-04T11:00:00.000Z',
    updatedAt: '2026-12-04T11:00:00.000Z',
    readingTime: 8,
    language: 'es',
  },

  {
    id: 'article-postgresql',
    title: 'Diseño y normalización de bases de datos con PostgreSQL',
    slug: 'postgresql-database-design',

    excerpt:
      'Fundamentos del modelado relacional, normalización e integridad de datos para sistemas empresariales.',

    content: {
      format: ArticleFormat.MARKDOWN,
      body: `
# Diseño y normalización de bases de datos con PostgreSQL

El diseño de bases de datos es fundamental para garantizar la consistencia y confiabilidad de la información.

## Normalización

Las formas normales permiten organizar los datos y reducir la redundancia.

- Primera Forma Normal (1NF).
- Segunda Forma Normal (2NF).
- Tercera Forma Normal (3NF).

## Integridad de datos

PostgreSQL ofrece mecanismos para mantener la consistencia mediante claves primarias, claves foráneas y restricciones.

## Conclusión

Un buen diseño relacional constituye una base sólida para cualquier sistema empresarial.
      `.trim(),
    },

    coverImage: {
      src: '/images/projects/postgresql.png',
      alt: 'Diseño de bases de datos relacionales con PostgreSQL',
    },

    author: articleAuthor,
    category: getCategory('databases'),

    tags: getTags([
      'postgresql',
      'architecture',
    ]),

    status: ArticleStatus.DRAFT,
    featured: true,

    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      readingTime: 7,
    },

    seo: {
      title: 'Diseño de bases de datos PostgreSQL | DevBlog',
      description:
        'Aprende normalización, modelado relacional e integridad de datos con PostgreSQL.',
      keywords: [
        'PostgreSQL',
        'SQL',
        'Database Design',
        '3NF',
      ],
    },

    createdAt: '2026-12-04T12:00:00.000Z',
    updatedAt: '2026-12-04T12:00:00.000Z',
    readingTime: 7,
    language: 'es',
  },

  {
    id: 'article-docker',
    title: 'Docker: consistencia entre desarrollo y producción',
    slug: 'docker-development-production',

    excerpt:
      'Cómo utilizar contenedores para estandarizar entornos de desarrollo y producción.',

    content: {
      format: ArticleFormat.MARKDOWN,
      body: `
# Docker: consistencia entre desarrollo y producción

Docker permite empaquetar aplicaciones y sus dependencias en contenedores reproducibles.

## Conceptos principales

- Imágenes.
- Contenedores.
- Dockerfile.
- Docker Compose.
- Volúmenes.
- Redes.

## Beneficios

La contenerización facilita la configuración de ambientes y mejora la consistencia durante el despliegue.
      `.trim(),
    },

    coverImage: {
      src: '/images/projects/docker.png',
      alt: 'Contenedores y herramientas Docker',
    },

    author: articleAuthor,
    category: getCategory('devops'),

    tags: getTags([
      'docker',
      'devops-tag',
    ]),

    status: ArticleStatus.DRAFT,
    featured: false,

    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      readingTime: 5,
    },

    seo: {
      title: 'Docker: desarrollo y producción | DevBlog',
      description:
        'Conoce cómo Docker ayuda a mantener entornos de desarrollo y producción consistentes.',
      keywords: [
        'Docker',
        'DevOps',
        'Containers',
        'CI/CD',
      ],
    },

    createdAt: '2026-12-04T13:00:00.000Z',
    updatedAt: '2026-12-04T13:00:00.000Z',
    readingTime: 5,
    language: 'es',
  },

  {
    id: 'article-computer-vision',
    title: 'Introducción a la visión por computadora',
    slug: 'computer-vision-introduction',

    excerpt:
      'Fundamentos del procesamiento digital de imágenes y sus aplicaciones en sistemas inteligentes.',

    content: {
      format: ArticleFormat.MARKDOWN,
      body: `
# Introducción a la visión por computadora

La visión por computadora permite que los sistemas procesen e interpreten información visual.

## Conceptos fundamentales

- Procesamiento digital de imágenes.
- Transformaciones geométricas.
- Segmentación.
- Detección de objetos.
- Extracción de características.
- Clasificación de imágenes.

## Aplicaciones

Esta tecnología tiene aplicaciones en robótica, medicina, industria y sistemas inteligentes.
      `.trim(),
    },

    coverImage: {
      src: '/images/projects/computer-vision.png',
      alt: 'Procesamiento digital de imágenes por computadora',
    },

    author: articleAuthor,
    category: getCategory('artificial-intelligence'),

    tags: getTags([
      'python',
      'machine-learning',
      'opencv',
    ]),

    status: ArticleStatus.DRAFT,
    featured: false,

    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      readingTime: 9,
    },

    seo: {
      title: 'Introducción a Computer Vision | DevBlog',
      description:
        'Explora los fundamentos de visión por computadora y sus aplicaciones.',
      keywords: [
        'Computer Vision',
        'OpenCV',
        'Artificial Intelligence',
        'Deep Learning',
      ],
    },

    createdAt: '2026-12-04T14:00:00.000Z',
    updatedAt: '2026-12-04T14:00:00.000Z',
    readingTime: 9,
    language: 'es',
  },
];

// ==========================================
// ARTICLE QUERIES
// ==========================================

/**
 * Returns all articles.
 */
export const getArticles = (): Article[] => {
  return articles;
};

/**
 * Returns articles ordered by creation date.
 */
export const getArticlesByDate = (): Article[] => {
  return [...articles].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );
};

/**
 * Returns only published articles.
 */
export const getPublishedArticles = (): Article[] => {
  return articles.filter(
    (article) => article.status === ArticleStatus.PUBLISHED
  );
};

/**
 * Returns featured published articles.
 */
export const getFeaturedArticles = (): Article[] => {
  return articles.filter(
    (article) =>
      article.featured &&
      article.status === ArticleStatus.PUBLISHED
  );
};

/**
 * Finds an article by its slug.
 */
export const getArticleBySlug = (
  slug: string
): Article | undefined => {
  return articles.find((article) => article.slug === slug);
};

/**
 * Returns articles by category slug.
 */
export const getArticlesByCategory = (
  categorySlug: string
): Article[] => {
  return articles.filter(
    (article) => article.category.slug === categorySlug
  );
};

/**
 * Returns articles by tag slug.
 */
export const getArticlesByTag = (
  tagSlug: string
): Article[] => {
  return articles.filter((article) =>
    article.tags.some((tag) => tag.slug === tagSlug)
  );
};

/**
 * Searches articles by title, excerpt, content or tags.
 */
export const searchArticles = (
  query: string
): Article[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return articles.filter((article) => {
    const searchableContent = [
      article.title,
      article.excerpt,
      article.content.body,
      article.category.name,
      article.author.name,
      ...article.tags.map((tag) => tag.name),
    ]
      .join(' ')
      .toLowerCase();

    return searchableContent.includes(normalizedQuery);
  });
};

/**
 * Returns the total number of articles.
 */
export const getArticlesCount = (): number => {
  return articles.length;
};

/**
 * Returns the number of published articles.
 */
export const getPublishedArticlesCount = (): number => {
  return getPublishedArticles().length;
};

/**
 * Returns articles ordered by popularity.
 */
export const getMostViewedArticles = (): Article[] => {
  return [...articles].sort(
    (a, b) => b.stats.views - a.stats.views
  );
};

/**
 * Returns articles ordered by likes.
 */
export const getMostLikedArticles = (): Article[] => {
  return [...articles].sort(
    (a, b) => b.stats.likes - a.stats.likes
  );
};

/**
 * Returns all available article categories.
 */
export const getArticleCategories = (): ArticleCategory[] => {
  return articleCategories;
};

/**
 * Returns all available article tags.
 */
export const getArticleTags = (): ArticleTag[] => {
  return articleTags;
};

export default articles;

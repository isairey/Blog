
import { useMemo } from 'react';

import BlogCard from './BlogCard';
import type { BlogArticle } from './BlogFeatured';
import type { BlogCategory } from './BlogFilters';

interface BlogGridProps {
  articles?: BlogArticle[];
  category?: BlogCategory;
  searchQuery?: string;
  columns?: 2 | 3 | 4;
  showDescriptions?: boolean;
  showTags?: boolean;
  className?: string;
}

const defaultArticles: BlogArticle[] = [
  {
    id: 'clean-architecture',
    slug: 'clean-architecture',
    title: 'Clean Architecture: construyendo aplicaciones mantenibles',
    description:
      'Una introducción a la separación de responsabilidades y las dependencias en proyectos de software.',
    category: 'Arquitectura',
    publishedAt: '2026-11-20',
    readingTime: 7,
    tags: ['Java', 'Spring Boot', 'Architecture'],
  },
  {
    id: 'spring-boot-rest',
    slug: 'spring-boot-rest',
    title: 'Diseñando APIs REST con Spring Boot',
    description:
      'Buenas prácticas para construir servicios backend organizados, escalables y fáciles de mantener.',
    category: 'Backend',
    publishedAt: '2026-11-15',
    readingTime: 6,
    tags: ['Java', 'Spring Boot', 'REST API'],
  },
  {
    id: 'react-typescript',
    slug: 'react-typescript',
    title: 'React y TypeScript: componentes bien tipados',
    description:
      'Cómo aprovechar TypeScript para crear componentes reutilizables y mejorar la calidad del código.',
    category: 'Frontend',
    publishedAt: '2026-11-10',
    readingTime: 5,
    tags: ['React', 'TypeScript', 'Frontend'],
  },
  {
    id: 'postgresql-normalization',
    slug: 'postgresql-normalization',
    title: 'Normalización de bases de datos con PostgreSQL',
    description:
      'Comprendiendo las formas normales y su aplicación en el diseño de bases de datos relacionales.',
    category: 'Bases de datos',
    publishedAt: '2026-11-05',
    readingTime: 8,
    tags: ['PostgreSQL', 'SQL', '3NF'],
  },
  {
    id: 'machine-learning-intro',
    slug: 'machine-learning-intro',
    title: 'Primeros pasos en Machine Learning',
    description:
      'Conceptos esenciales para comprender los modelos de aprendizaje automático y sus aplicaciones.',
    category: 'Inteligencia artificial',
    publishedAt: '2026-10-28',
    readingTime: 9,
    tags: ['Python', 'Machine Learning', 'IA'],
  },
  {
    id: 'git-workflow',
    slug: 'git-workflow',
    title: 'Un flujo de trabajo eficiente con Git',
    description:
      'Organización de ramas, commits y colaboración para mantener proyectos bajo control.',
    category: 'Desarrollo',
    publishedAt: '2026-10-20',
    readingTime: 4,
    tags: ['Git', 'GitHub', 'Workflow'],
  },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function matchesCategory(
  article: BlogArticle,
  category: BlogCategory,
): boolean {
  if (category === 'all') {
    return true;
  }

  const articleCategory = normalizeText(article.category);

  const categoryMap: Record<Exclude<BlogCategory, 'all'>, string[]> = {
    development: ['desarrollo', 'development', 'programacion'],
    backend: ['backend', 'back-end'],
    frontend: ['frontend', 'front-end'],
    database: ['bases de datos', 'database', 'databases'],
    'artificial-intelligence': [
      'inteligencia artificial',
      'artificial intelligence',
      'machine learning',
      'deep learning',
      'ia',
    ],
    architecture: ['arquitectura', 'architecture'],
  };

  return categoryMap[category].some((value) =>
    articleCategory.includes(normalizeText(value)),
  );
}

export default function BlogGrid({
  articles,
  category = 'all',
  searchQuery = '',
  columns = 3,
  showDescriptions = true,
  showTags = true,
  className = '',
}: BlogGridProps) {
  const articleList = articles ?? defaultArticles;

  const filteredArticles = useMemo(() => {
    const query = normalizeText(searchQuery);

    return articleList
      .filter((article) => matchesCategory(article, category))
      .filter((article) => {
        if (!query) {
          return true;
        }

        const searchableContent = normalizeText(
          [
            article.title,
            article.description,
            article.category,
            ...(article.tags ?? []),
          ].join(' '),
        );

        return searchableContent.includes(query);
      })
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime(),
      );
  }, [articleList, category, searchQuery]);

  const gridClasses = [
    'blog-grid',
    `blog-grid--${columns}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (filteredArticles.length === 0) {
    return (
      <div className="blog-grid__empty" role="status">
        <h3 className="blog-grid__empty-title">
          No se encontraron artículos
        </h3>

        <p className="blog-grid__empty-description">
          Prueba con otra categoría o modifica tu búsqueda.
        </p>
      </div>
    );
  }

  return (
    <div className={gridClasses}>
      {filteredArticles.map((article) => (
        <BlogCard
          key={article.id}
          article={article}
          showDescription={showDescriptions}
          showTags={showTags}
        />
      ))}
    </div>
  );
}

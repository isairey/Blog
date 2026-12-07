
import { useMemo } from 'react';

import {
  ArrowRight,
  BookOpen,
  FileSearch,
  Hash,
  LayoutGrid,
  Search,
  Sparkles,
} from 'lucide-react';

import BlogCard from './BlogCard';
import type { BlogArticle } from './BlogFeatured';
import type { BlogCategory } from './BlogFilters';

import './BlogGrid.css';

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
    development: [
      'desarrollo',
      'development',
      'programacion',
      'programming',
    ],
    backend: ['backend', 'back-end'],
    frontend: ['frontend', 'front-end'],
    database: [
      'bases de datos',
      'base de datos',
      'database',
      'databases',
    ],
    'artificial-intelligence': [
      'inteligencia artificial',
      'artificial intelligence',
      'machine learning',
      'deep learning',
      'computer vision',
      'ia',
    ],
    architecture: [
      'arquitectura',
      'architecture',
      'diseno de software',
      'software design',
    ],
  };

  return categoryMap[category].some(
    (value) => articleCategory === normalizeText(value),
  );
}

function getDateValue(date: string): number {
  const value = new Date(`${date}T12:00:00`).getTime();

  return Number.isNaN(value) ? 0 : value;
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
            article.author ?? '',
            ...(article.tags ?? []),
          ].join(' '),
        );

        return searchableContent.includes(query);
      })
      .sort(
        (a, b) =>
          getDateValue(b.publishedAt) - getDateValue(a.publishedAt),
      );
  }, [articleList, category, searchQuery]);

  const gridClasses = [
    'blog-grid',
    `blog-grid--${columns}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasFilters = category !== 'all' || searchQuery.trim().length > 0;

  if (filteredArticles.length === 0) {
    return (
      <section className="blog-grid__empty" role="status">
        <div className="blog-grid__empty-visual">
          <div className="blog-grid__empty-grid" />

          <div className="blog-grid__empty-icon">
            <FileSearch size={42} strokeWidth={1.6} />
          </div>

          <span className="blog-grid__empty-code">
            404 / POSTS
          </span>
        </div>

        <div className="blog-grid__empty-content">
          <span className="blog-grid__empty-eyebrow">
            <Search size={13} aria-hidden="true" />
            SIN RESULTADOS
          </span>

          <h3 className="blog-grid__empty-title">
            No encontramos artículos
          </h3>

          <p className="blog-grid__empty-description">
            No hay publicaciones que coincidan con los filtros
            actuales. Prueba con otra categoría o modifica tu búsqueda.
          </p>

          {hasFilters && (
            <div className="blog-grid__empty-hint">
              <Sparkles size={15} aria-hidden="true" />
              Intenta utilizar palabras clave diferentes.
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="blog-grid-section">
      {/* Grid heading */}
      <div className="blog-grid__header">
        <div className="blog-grid__heading">
          <div className="blog-grid__heading-icon">
            <BookOpen size={21} aria-hidden="true" />
          </div>

          <div>
            <span className="blog-grid__eyebrow">
              KNOWLEDGE ARCHIVE
            </span>

            <h3 className="blog-grid__title">
              Explora los artículos
            </h3>
          </div>
        </div>

        <div className="blog-grid__results">
          <span className="blog-grid__results-number">
            {String(filteredArticles.length).padStart(2, '0')}
          </span>

          <span className="blog-grid__results-label">
            {filteredArticles.length === 1
              ? 'ARTÍCULO'
              : 'ARTÍCULOS'}
          </span>
        </div>
      </div>

      {/* Active filters */}
      <div className="blog-grid__toolbar">
        <div className="blog-grid__toolbar-info">
          <span className="blog-grid__toolbar-dot" />

          <span>
            {hasFilters
              ? 'RESULTADOS FILTRADOS'
              : 'MOSTRANDO TODAS LAS PUBLICACIONES'}
          </span>
        </div>

        <div className="blog-grid__toolbar-layout">
          <LayoutGrid size={14} aria-hidden="true" />
          <span>{columns} COLUMNAS</span>
        </div>
      </div>

      {/* Articles */}
      <div className={gridClasses}>
        {filteredArticles.map((article, index) => (
          <div
            className="blog-grid__item"
            key={article.id}
            style={
              {
                '--grid-item-index': index,
              } as React.CSSProperties
            }
          >
            <BlogCard
              article={article}
              showDescription={showDescriptions}
              showTags={showTags}
            />
          </div>
        ))}
      </div>

      {/* Bottom information */}
      <div className="blog-grid__footer">
        <span className="blog-grid__footer-mark">
          <Hash size={13} aria-hidden="true" />
          DEV / BLOG
        </span>

        <span className="blog-grid__footer-message">
          Cada artículo es una nueva oportunidad para aprender.
        </span>

        <span className="blog-grid__footer-arrow">
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}

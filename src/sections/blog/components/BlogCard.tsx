
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  FileText,
  Hash,
  Sparkles,
} from 'lucide-react';

import type { BlogArticle } from './BlogFeatured';
import BlogCategory from './BlogCategory';
import './BlogCard.css';

interface BlogCardProps {
  article: BlogArticle;
  showDescription?: boolean;
  showTags?: boolean;
  className?: string;
}

function formatDate(date: string): string {
  const parsedDate = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsedDate);
}

export default function BlogCard({
  article,
  showDescription = true,
  showTags = true,
  className = '',
}: BlogCardProps) {
  const articleUrl = article.externalUrl
    ? article.externalUrl
    : `/blog/${article.slug}`;

  const externalProps = article.externalUrl
    ? {
        target: '_blank' as const,
        rel: 'noopener noreferrer',
      }
    : {};

  const tags = (article.tags ?? []).filter(Boolean);
  const cardClasses = ['blog-card', className].filter(Boolean).join(' ');

  return (
    <article className={cardClasses}>
      {/* Barra de identidad */}
      <div className="blog-card__topbar">
        <span className="blog-card__topbar-label">
          <span className="blog-card__status-dot" />
          ARTÍCULO
        </span>

        <span className="blog-card__topbar-number">
          <Hash size={12} aria-hidden="true" />
          {String(article.slug.length).padStart(2, '0')}
        </span>
      </div>

      {/* Portada */}
      <a
        href={articleUrl}
        className="blog-card__image-link"
        aria-label={`Abrir artículo: ${article.title}`}
        {...externalProps}
      >
        <div className="blog-card__image-wrapper">
          {article.coverImage ? (
            <img
              src={article.coverImage}
              alt=""
              className="blog-card__image"
              loading="lazy"
            />
          ) : (
            <div
              className="blog-card__image-placeholder"
              aria-hidden="true"
            >
              <div className="blog-card__placeholder-grid" />
              <FileText
                className="blog-card__placeholder-icon"
                size={58}
                strokeWidth={1.4}
              />
              <span className="blog-card__placeholder-code">
                DEV / NOTES
              </span>
            </div>
          )}

          <div className="blog-card__image-overlay">
            <span className="blog-card__image-caption">
              <Sparkles size={13} aria-hidden="true" />
              KNOWLEDGE BASE
            </span>

            <span className="blog-card__image-arrow">
              <ArrowUpRight size={21} aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>

      {/* Contenido */}
      <div className="blog-card__content">
        {/* Categoría y metadatos */}
        <div className="blog-card__category-row">
          <BlogCategory
            category={article.category}
            variant="compact"
          />

          <span className="blog-card__reading-time">
            <Clock3 size={14} aria-hidden="true" />
            {article.readingTime} min
          </span>
        </div>

        {/* Fecha */}
        <div className="blog-card__date">
          <CalendarDays size={15} aria-hidden="true" />
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
        </div>

        {/* Título */}
        <h3 className="blog-card__title">
          <a href={articleUrl} {...externalProps}>
            {article.title}
          </a>
        </h3>

        {/* Descripción */}
        {showDescription && article.description && (
          <p className="blog-card__description">
            {article.description}
          </p>
        )}

        {/* Etiquetas */}
        {showTags && tags.length > 0 && (
          <div className="blog-card__tags-wrapper">
            <span className="blog-card__tags-label">
              <Hash size={12} aria-hidden="true" />
              TEMAS
            </span>

            <ul
              className="blog-card__tags"
              aria-label="Etiquetas del artículo"
            >
              {tags.slice(0, 4).map((tag: string) => (
                <li key={tag} className="blog-card__tag">
                  {tag}
                </li>
              ))}

              {tags.length > 4 && (
                <li className="blog-card__tag blog-card__tag--more">
                  +{tags.length - 4}
                </li>
              )}
            </ul>
          </div>
        )}

        {/* Pie */}
        <div className="blog-card__footer">
          <a
            href={articleUrl}
            className="blog-card__link"
            aria-label={`Leer artículo: ${article.title}`}
            {...externalProps}
          >
            <span>Leer artículo</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <span className="blog-card__footer-mark" aria-hidden="true">
            <ArrowDownRight size={19} />
          </span>
        </div>
      </div>
    </article>
  );
}

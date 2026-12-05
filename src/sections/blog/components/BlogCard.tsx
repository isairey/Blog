
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  FileText,
} from 'lucide-react';

import type { BlogArticle } from './BlogFeatured';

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
  const cardClasses = [
    'blog-card',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const articleUrl = article.externalUrl
    ? article.externalUrl
    : `/blog/${article.slug}`;

  return (
    <article className={cardClasses}>
      {/* Cover */}
      <a
        href={articleUrl}
        className="blog-card__image-link"
        aria-label={`Abrir artículo: ${article.title}`}
        target={article.externalUrl ? '_blank' : undefined}
        rel={article.externalUrl ? 'noopener noreferrer' : undefined}
        tabIndex={-1}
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
              <FileText size={36} strokeWidth={1.3} />
            </div>
          )}

          <span className="blog-card__category">
            {article.category}
          </span>
        </div>
      </a>

      {/* Content */}
      <div className="blog-card__content">
        {/* Metadata */}
        <div className="blog-card__meta">
          <span className="blog-card__date">
            <CalendarDays size={14} aria-hidden="true" />

            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          </span>

          <span className="blog-card__meta-separator" aria-hidden="true">
            ·
          </span>

          <span className="blog-card__reading-time">
            <Clock3 size={14} aria-hidden="true" />
            {article.readingTime} min
          </span>
        </div>

        {/* Title */}
        <h3 className="blog-card__title">
          <a
            href={articleUrl}
            target={article.externalUrl ? '_blank' : undefined}
            rel={article.externalUrl ? 'noopener noreferrer' : undefined}
          >
            {article.title}
          </a>
        </h3>

        {/* Description */}
        {showDescription && (
          <p className="blog-card__description">
            {article.description}
          </p>
        )}

        {/* Tags */}
      
{/* Tags */}
{showTags && (
  <ul className="blog-card__tags" aria-label="Etiquetas del artículo">
    {(article.tags ?? []).map((tag: string) => (
      <li key={tag} className="blog-card__tag">
        {tag}
      </li>
    ))}
  </ul>
)}


        {/* Read More */}
        <div className="blog-card__footer">
          <a
            href={articleUrl}
            className="blog-card__link"
            target={article.externalUrl ? '_blank' : undefined}
            rel={article.externalUrl ? 'noopener noreferrer' : undefined}
            aria-label={`Leer artículo: ${article.title}`}
          >
            Leer artículo
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

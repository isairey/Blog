
import {
  CalendarDays,
  Clock3,
  MessageCircle,
  UserRound,
} from 'lucide-react';

import './BlogMeta.css';

interface BlogMetaProps {
  publishedAt?: string;
  readingTime?: number;
  author?: string;
  commentsCount?: number;
  showAuthor?: boolean;
  showComments?: boolean;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
}

interface MetaItemProps {
  icon: typeof CalendarDays;
  children: React.ReactNode;
  className?: string;
}

function formatDate(date?: string): string {
  if (!date) return 'Fecha no disponible';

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

function MetaItem({
  icon: Icon,
  children,
  className = '',
}: MetaItemProps) {
  return (
    <span className={`blog-meta__item ${className}`.trim()}>
      <span className="blog-meta__icon">
        <Icon size={14} strokeWidth={2.4} aria-hidden="true" />
      </span>

      <span className="blog-meta__text">
        {children}
      </span>
    </span>
  );
}

export default function BlogMeta({
  publishedAt,
  readingTime,
  author = 'Isaí Reyes',
  commentsCount,
  showAuthor = true,
  showComments = false,
  className = '',
  variant = 'default',
}: BlogMetaProps) {
  const classes = [
    'blog-meta',
    `blog-meta--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {publishedAt && (
        <MetaItem icon={CalendarDays} className="blog-meta__date">
          <time dateTime={publishedAt}>
            {formatDate(publishedAt)}
          </time>
        </MetaItem>
      )}

      {typeof readingTime === 'number' && readingTime > 0 && (
        <MetaItem icon={Clock3} className="blog-meta__reading">
          {readingTime} min de lectura
        </MetaItem>
      )}

      {showAuthor && author && (
        <MetaItem icon={UserRound} className="blog-meta__author">
          {author}
        </MetaItem>
      )}

      {showComments && typeof commentsCount === 'number' && (
        <MetaItem icon={MessageCircle} className="blog-meta__comments">
          {commentsCount}{' '}
          {commentsCount === 1 ? 'comentario' : 'comentarios'}
        </MetaItem>
      )}
    </div>
  );
}

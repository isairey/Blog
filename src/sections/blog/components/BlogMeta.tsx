
import {
  CalendarDays,
  Clock3,
  MessageCircle,
  UserRound,
} from 'lucide-react';

interface BlogMetaProps {
  publishedAt?: string;
  readingTime?: number;
  author?: string;
  commentsCount?: number;
  showAuthor?: boolean;
  showComments?: boolean;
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

export default function BlogMeta({
  publishedAt,
  readingTime,
  author = 'Isaí Reyes',
  commentsCount,
  showAuthor = true,
  showComments = false,
  className = '',
}: BlogMetaProps) {
  return (
    <div className={`blog-meta ${className}`.trim()}>
      {publishedAt && (
        <span className="blog-meta__item">
          <CalendarDays
            size={15}
            aria-hidden="true"
          />
          <time dateTime={publishedAt}>
            {formatDate(publishedAt)}
          </time>
        </span>
      )}

      {typeof readingTime === 'number' && readingTime > 0 && (
        <span className="blog-meta__item">
          <Clock3
            size={15}
            aria-hidden="true"
          />
          <span>{readingTime} min de lectura</span>
        </span>
      )}

      {showAuthor && author && (
        <span className="blog-meta__item">
          <UserRound
            size={15}
            aria-hidden="true"
          />
          <span>{author}</span>
        </span>
      )}

      {showComments && typeof commentsCount === 'number' && (
        <span className="blog-meta__item">
          <MessageCircle
            size={15}
            aria-hidden="true"
          />
          <span>
            {commentsCount} {commentsCount === 1 ? 'comentario' : 'comentarios'}
          </span>
        </span>
      )}
    </div>
  );
}

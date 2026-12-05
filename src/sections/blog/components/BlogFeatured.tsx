
import {
  ArrowUpRight,
 
  Clock3,
  Sparkles,
} from 'lucide-react';

import BlogCategory from './BlogCategory';
import BlogMeta from './BlogMeta';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: number;
  coverImage?: string;
  featured?: boolean;
  tags?: string[];
  externalUrl?: string;
  author?: string;
}

interface BlogFeaturedProps {
  article?: BlogArticle;
  className?: string;
}

const defaultFeaturedArticle: BlogArticle = {
  id: 'labguardian-ai',
  slug: 'labguardian-ai',
  title: 'LabGuardian AI: inteligencia artificial para garantizar la calidad de muestras clínicas',
  description:
    'Una propuesta tecnológica que combina inteligencia artificial, trazabilidad y análisis predictivo para identificar riesgos de degradación en muestras de laboratorio clínico.',
  category: 'artificial-intelligence',
  publishedAt: '2026-12-05',
  readingTime: 8,
  coverImage: '/images/blog/labguardian-ai.jpg',
  featured: true,
  tags: [
    'Artificial Intelligence',
    'Python',
    'Machine Learning',
    'Healthcare',
  ],
  author: 'Isaí Reyes',
};

export default function BlogFeatured({
  article = defaultFeaturedArticle,
  className = '',
}: BlogFeaturedProps) {
  const articleUrl = article.externalUrl
    ? article.externalUrl
    : `/blog/${article.slug}`;

  return (
    <article className={`blog-featured ${className}`.trim()}>
      <div className="blog-featured__visual">
        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt=""
            className="blog-featured__image"
            loading="lazy"
          />
        ) : (
          <div
            className="blog-featured__image-placeholder"
            aria-hidden="true"
          >
            <Sparkles size={48} strokeWidth={1.2} />
          </div>
        )}

        <span className="blog-featured__badge">
          <Sparkles size={14} aria-hidden="true" />
          Destacado
        </span>
      </div>

      <div className="blog-featured__content">
        <div className="blog-featured__topline">
          <BlogCategory category={article.category} />

          <span className="blog-featured__reading-time">
            <Clock3 size={15} aria-hidden="true" />
            {article.readingTime} min de lectura
          </span>
        </div>

        <h3 className="blog-featured__title">
          {article.title}
        </h3>

        <p className="blog-featured__description">
          {article.description}
        </p>

        {article.tags && article.tags.length > 0 && (
          <ul className="blog-featured__tags" aria-label="Etiquetas del artículo">
            {article.tags.map((tag) => (
              <li key={tag} className="blog-featured__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="blog-featured__footer">
          <BlogMeta
            publishedAt={article.publishedAt}
            readingTime={undefined}
            author={article.author}
            showAuthor
          />

          <a
            href={articleUrl}
            className="blog-featured__link"
            target={article.externalUrl ? '_blank' : undefined}
            rel={article.externalUrl ? 'noopener noreferrer' : undefined}
          >
            Leer artículo
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

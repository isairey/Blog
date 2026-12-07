
import {
  ArrowUpRight,
  Clock3,
  Code2,
  Sparkles,
} from 'lucide-react';

import BlogCategory from './BlogCategory';
import BlogMeta from './BlogMeta';
import './BlogFeatured.css';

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
  title:
    'LabGuardian AI: inteligencia artificial para garantizar la calidad de muestras clínicas',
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

  const externalProps = article.externalUrl
    ? {
        target: '_blank' as const,
        rel: 'noopener noreferrer',
      }
    : {};

  const tags = (article.tags ?? []).filter(Boolean);

  const featuredClasses = [
    'blog-featured',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={featuredClasses}>
      {/* Identidad superior */}
      <div className="blog-featured__header">
        <div className="blog-featured__header-label">
          <Sparkles size={16} aria-hidden="true" />
          <span>CONTENIDO DESTACADO</span>
        </div>

        <span className="blog-featured__header-index">
          FEATURED / 001
        </span>
      </div>

      <div className="blog-featured__layout">
        {/* Portada */}
        <a
          href={articleUrl}
          className="blog-featured__visual"
          aria-label={`Abrir artículo: ${article.title}`}
          {...externalProps}
        >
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
              <div className="blog-featured__placeholder-grid" />

              <div className="blog-featured__placeholder-content">
                <Code2 size={66} strokeWidth={1.3} />
                <span>IDEAS INTO SOFTWARE</span>
              </div>
            </div>
          )}

          <div className="blog-featured__visual-overlay">
            <span className="blog-featured__visual-caption">
              <Sparkles size={14} aria-hidden="true" />
              SELECCIÓN EDITORIAL
            </span>

            <span className="blog-featured__visual-arrow">
              <ArrowUpRight size={23} aria-hidden="true" />
            </span>
          </div>

          <span className="blog-featured__visual-number">
            01
          </span>
        </a>

        {/* Información */}
        <div className="blog-featured__content">
          <div className="blog-featured__topline">
            <BlogCategory
              category={article.category}
              variant="default"
            />

            <span className="blog-featured__reading-time">
              <Clock3 size={15} aria-hidden="true" />
              {article.readingTime} min
            </span>
          </div>

          <div className="blog-featured__eyebrow">
            <span className="blog-featured__eyebrow-line" />
            <span>UNA NUEVA PUBLICACIÓN</span>
          </div>

          <h2 className="blog-featured__title">
            <a href={articleUrl} {...externalProps}>
              {article.title}
            </a>
          </h2>

          <p className="blog-featured__description">
            {article.description}
          </p>

          {tags.length > 0 && (
            <div className="blog-featured__tags-wrapper">
              <span className="blog-featured__tags-label">
                TEMAS RELACIONADOS
              </span>

              <ul
                className="blog-featured__tags"
                aria-label="Etiquetas del artículo"
              >
                {tags.map((tag) => (
                  <li key={tag} className="blog-featured__tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="blog-featured__footer">
            <div className="blog-featured__meta">
              <BlogMeta
                publishedAt={article.publishedAt}
                author={article.author}
                showAuthor={Boolean(article.author)}
                showComments={false}
                variant="featured"
              />
            </div>

            <a
              href={articleUrl}
              className="blog-featured__link"
              aria-label={`Leer artículo: ${article.title}`}
              {...externalProps}
            >
              <span>Leer artículo</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Decoración inferior */}
      <div className="blog-featured__bottom-bar">
        <span>IDEAS · TECNOLOGÍA · DESARROLLO</span>
        <span>IR / READ MORE ↗</span>
      </div>
    </article>
  );
}


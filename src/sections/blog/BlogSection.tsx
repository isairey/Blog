
import {
  ArrowRight,
  BookOpen,
  Code2,
} from 'lucide-react';

import './BlogSection.css';

import BlogFeatured from './components/BlogFeatured';
import BlogFilters from './components/BlogFilters';
import BlogGrid from './components/BlogGrid';

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="blog-section"
      aria-labelledby="blog-section-title"
    >
      <div className="blog-section__container">

        {/* Section Header */}
        <header className="blog-section__header">
          <div className="blog-section__heading">
            <span className="blog-section__eyebrow">
              <BookOpen size={16} />
              Blog & Knowledge
            </span>

            <h2
              id="blog-section-title"
              className="blog-section__title"
            >
              Ideas, experiencias y
              <span className="blog-section__title-highlight">
                {' '}aprendizajes.
              </span>
            </h2>

            <p className="blog-section__description">
              Un espacio donde comparto conocimientos, experimentos,
              soluciones técnicas y experiencias construyendo software.
            </p>
          </div>

          <div className="blog-section__header-decoration" aria-hidden="true">
            <Code2 size={42} strokeWidth={1.2} />
          </div>
        </header>

        {/* Featured Article */}
        <div className="blog-section__featured">
          <div className="blog-section__block-heading">
            <span className="blog-section__label">
              Artículo destacado
            </span>
          </div>

          <BlogFeatured />
        </div>

        {/* Articles */}
        <div className="blog-section__articles">
          <div className="blog-section__articles-header">
            <div>
              <span className="blog-section__label">
                Explora el contenido
              </span>

              <h3 className="blog-section__subtitle">
                Últimos artículos
              </h3>
            </div>

            <span className="blog-section__articles-caption">
              Conocimiento en constante evolución
            </span>
          </div>

          {/* Article Filters */}
          <div className="blog-section__filters">
            <BlogFilters />
          </div>

          {/* Article Grid */}
          <div className="blog-section__grid">
            <BlogGrid />
          </div>
        </div>

        {/* Footer */}
        
<footer className="blog-section__footer">
  <div className="blog-section__footer-content">
    <h3 className="blog-section__footer-title">
      Aprender, construir y compartir.
    </h3>

    <p className="blog-section__footer-description">
      Cada proyecto representa una oportunidad para aprender
      algo nuevo y compartirlo con la comunidad.
    </p>
  </div>

  <a
    href="https://github.com/isairey"
    target="_blank"
    rel="noopener noreferrer"
    className="blog-section__footer-link"
    aria-label="Visitar mi perfil de GitHub"
  >
    <span>Explorar proyectos</span>
    <ArrowRight size={17} aria-hidden="true" />
  </a>
</footer>


      </div>
    </section>
  );
}

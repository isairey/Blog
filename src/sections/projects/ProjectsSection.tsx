
import './ProjectsSection.css';

import ProjectFeatured from './components/ProjectFeatured';
import ProjectFilters from './components/ProjectFilters';
import ProjectGrid from './components/ProjectGrid';

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      <div className="projects-section__container">
        <header className="projects-section__header">
          <div className="projects-section__heading">
            <span className="projects-section__eyebrow">
              Lo que he construido
            </span>

            <h2
              id="projects-title"
              className="projects-section__title"
            >
              Proyectos destacados
            </h2>

            <p className="projects-section__description">
              Una selección de proyectos personales y profesionales en los
              que transformo ideas en soluciones mediante ingeniería de
              software, desarrollo web e inteligencia artificial.
            </p>
          </div>
        </header>

        <div className="projects-section__featured">
          <ProjectFeatured />
        </div>

        <div className="projects-section__catalog">
          <div className="projects-section__catalog-header">
            <div>
              <h3 className="projects-section__subtitle">
                Explora mis proyectos
              </h3>

              <p className="projects-section__supporting-text">
                Aplicaciones, herramientas y experimentos tecnológicos.
              </p>
            </div>
          </div>

          <ProjectFilters />

          <ProjectGrid />
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;

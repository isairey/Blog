
import ProjectCard, { type Project } from './ProjectCard';

interface ProjectGridProps {
  projects?: Project[];
  columns?: 1 | 2 | 3;
  showImages?: boolean;
  showCategories?: boolean;
  showTechnologies?: boolean;
  showLinks?: boolean;
  emptyMessage?: string;
  className?: string;
}

interface ProjectGridItemProps {
  project: Project;
  showImages: boolean;
  showCategories: boolean;
  showTechnologies: boolean;
  showLinks: boolean;
}

function ProjectGridItem({
  project,
  showImages,
  showCategories,
  showTechnologies,
  showLinks,
}: ProjectGridItemProps) {
  return (
    <ProjectCard
      project={project}
      showImage={showImages}
      showCategory={showCategories}
      showTechnologies={showTechnologies}
      showLinks={showLinks}
    />
  );
}

function ProjectGrid({
  projects = [],
  columns = 3,
  showImages = true,
  showCategories = true,
  showTechnologies = true,
  showLinks = true,
  emptyMessage = 'No hay proyectos disponibles en esta categoría.',
  className = '',
}: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div
        className={`project-grid project-grid--empty ${className}`.trim()}
        role="status"
      >
        <p className="project-grid__empty-message">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`project-grid project-grid--columns-${columns} ${className}`.trim()}
      aria-label="Listado de proyectos"
    >
      {projects.map((project) => (
        <div
          key={project.id}
          className="project-grid__item"
        >
          <ProjectGridItem
            project={project}
            showImages={showImages}
            showCategories={showCategories}
            showTechnologies={showTechnologies}
            showLinks={showLinks}
          />
        </div>
      ))}
    </div>
  );
}

export default ProjectGrid;

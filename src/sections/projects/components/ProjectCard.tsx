
import { ArrowUpRight } from 'lucide-react';

import Badge from '@/components/common/Badge/Badge';

import ProjectTechnologies from './ProjectTechnologies';
import ProjectLinks from './ProjectLinks';

export type ProjectCategory =
  | 'web'
  | 'mobile'
  | 'backend'
  | 'ai'
  | 'desktop'
  | 'other';

export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  category: ProjectCategory;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  status?: 'completed' | 'in-progress' | 'archived';
}

interface ProjectCardProps {
  project: Project;
  showImage?: boolean;
  showCategory?: boolean;
  showTechnologies?: boolean;
  showLinks?: boolean;
  className?: string;
}

const categoryLabels: Record<ProjectCategory, string> = {
  web: 'Desarrollo web',
  mobile: 'Aplicación móvil',
  backend: 'Backend',
  ai: 'Inteligencia artificial',
  desktop: 'Aplicación de escritorio',
  other: 'Otros proyectos',
};

const statusLabels: Record<NonNullable<Project['status']>, string> = {
  completed: 'Completado',
  'in-progress': 'En desarrollo',
  archived: 'Archivado',
};

function ProjectCard({
  project,
  showImage = true,
  showCategory = true,
  showTechnologies = true,
  showLinks = true,
  className = '',
}: ProjectCardProps) {
  const status = project.status ?? 'completed';

  return (
    <article
      className={`project-card ${className}`.trim()}
      aria-labelledby={`project-title-${project.id}`}
    >
      {showImage && (
        <div className="project-card__image-wrapper">
          {project.image ? (
            <img
              className="project-card__image"
              src={project.image}
              alt={`Vista previa del proyecto ${project.title}`}
              loading="lazy"
            />
          ) : (
            <div
              className="project-card__image-placeholder"
              role="img"
              aria-label={`Imagen no disponible para ${project.title}`}
            >
              <span>{project.title.charAt(0).toUpperCase()}</span>
            </div>
          )}

          {project.featured && (
            <Badge variant="primary" className="project-card__featured">
              Destacado
            </Badge>
          )}

          <span
            className={`project-card__status project-card__status--${status}`}
          >
            {statusLabels[status]}
          </span>
        </div>
      )}

      <div className="project-card__content">
        {showCategory && (
          <div className="project-card__category">
            <Badge variant="secondary">
              {categoryLabels[project.category]}
            </Badge>
          </div>
        )}

        <div className="project-card__heading">
          <h3
            id={`project-title-${project.id}`}
            className="project-card__title"
          >
            {project.title}
          </h3>

          <ArrowUpRight
            className="project-card__heading-icon"
            size={20}
            aria-hidden="true"
          />
        </div>

        <p className="project-card__description">
          {project.description}
        </p>

        {showTechnologies && project.technologies.length > 0 && (
          <div className="project-card__technologies">
            <ProjectTechnologies technologies={project.technologies} />
          </div>
        )}

        {showLinks && (
          <div className="project-card__links">
            <ProjectLinks
              githubUrl={project.githubUrl}
              demoUrl={project.demoUrl}
            />
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;

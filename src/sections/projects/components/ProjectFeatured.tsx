
import { ArrowUpRight, Sparkles } from 'lucide-react';

import Badge from '@/components/common/Badge/Badge';

import ProjectCard, { type Project } from './ProjectCard';
import ProjectTechnologies from './ProjectTechnologies';
import ProjectLinks from './ProjectLinks';

interface ProjectFeaturedProps {
  project?: Project;
  title?: string;
  description?: string;
  showTechnologies?: boolean;
  showLinks?: boolean;
  className?: string;
}

const defaultProject: Project = {
  id: 'labguardian-ai',
  title: 'LabGuardian AI',
  description:
    'Plataforma inteligente orientada al control de calidad y trazabilidad de muestras de laboratorio clínico, utilizando análisis de datos para identificar posibles riesgos de degradación.',
  category: 'ai',
  technologies: [
    'React',
    'TypeScript',
    'Python',
    'FastAPI',
    'Machine Learning',
    'PostgreSQL',
  ],
  githubUrl: 'https://github.com/isairey',
  featured: true,
  status: 'in-progress',
};

function ProjectFeatured({
  project = defaultProject,
  title = 'Proyecto destacado',
  //description = 'Una muestra de las soluciones tecnológicas en las que estoy trabajando.',
  showTechnologies = true,
  showLinks = true,
  className = '',
}: ProjectFeaturedProps) {
  return (
    <article
      className={`project-featured ${className}`.trim()}
      aria-labelledby="project-featured-title"
    >
      <div className="project-featured__content">
        <div className="project-featured__eyebrow">
          <Sparkles size={16} aria-hidden="true" />
          <span>{title}</span>
        </div>

        <div className="project-featured__heading">
          <div>
            <Badge variant="primary">
              {project.category === 'ai'
                ? 'Inteligencia artificial'
                : project.category === 'web'
                  ? 'Desarrollo web'
                  : project.category === 'backend'
                    ? 'Backend'
                    : 'Proyecto seleccionado'}
            </Badge>

            <h3
              id="project-featured-title"
              className="project-featured__title"
            >
              {project.title}
            </h3>
          </div>

          <ArrowUpRight
            className="project-featured__arrow"
            size={28}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>

        <p className="project-featured__description">
          {project.description}
        </p>

        {showTechnologies && project.technologies.length > 0 && (
          <div className="project-featured__technologies">
            <h4>Tecnologías utilizadas</h4>

            <ProjectTechnologies
              technologies={project.technologies}
            />
          </div>
        )}

        {showLinks && (
          <div className="project-featured__links">
            <ProjectLinks
              githubUrl={project.githubUrl}
              demoUrl={project.demoUrl}
            />
          </div>
        )}
      </div>

      <div className="project-featured__visual">
        {project.image ? (
          <img
            src={project.image}
            alt={`Vista previa de ${project.title}`}
            className="project-featured__image"
            loading="lazy"
          />
        ) : (
          <div className="project-featured__placeholder">
            <div className="project-featured__placeholder-icon">
              <ProjectCard
                project={project}
                showImage={false}
                showCategory={false}
                showTechnologies={false}
                showLinks={false}
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectFeatured;

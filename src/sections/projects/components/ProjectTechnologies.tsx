
import { Code2 } from 'lucide-react';

interface ProjectTechnologiesProps {
  technologies: string[];
  maxVisible?: number;
  showIcon?: boolean;
  showMore?: boolean;
  className?: string;
}

function ProjectTechnologies({
  technologies,
  maxVisible,
  showIcon = false,
  showMore = true,
  className = '',
}: ProjectTechnologiesProps) {
  const uniqueTechnologies = Array.from(
    new Set(
      technologies
        .map((technology) => technology.trim())
        .filter(Boolean),
    ),
  );

  const visibleTechnologies =
    maxVisible && maxVisible > 0
      ? uniqueTechnologies.slice(0, maxVisible)
      : uniqueTechnologies;

  const hiddenCount =
    uniqueTechnologies.length - visibleTechnologies.length;

  if (uniqueTechnologies.length === 0) {
    return null;
  }

  return (
    <ul
      className={`project-technologies ${className}`.trim()}
      aria-label="Tecnologías utilizadas en el proyecto"
    >
      {visibleTechnologies.map((technology) => (
        <li
          key={technology}
          className="project-technologies__item"
        >
          {showIcon && (
            <Code2
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}

          <span>{technology}</span>
        </li>
      ))}

      {showMore && hiddenCount > 0 && (
        <li
          className="project-technologies__more"
          aria-label={`${hiddenCount} tecnologías adicionales`}
        >
          +{hiddenCount}
        </li>
      )}
    </ul>
  );
}

export default ProjectTechnologies;

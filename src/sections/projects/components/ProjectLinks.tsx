
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';

interface ProjectLinksProps {
  githubUrl?: string;
  demoUrl?: string;
  githubLabel?: string;
  demoLabel?: string;
  showIcons?: boolean;
  className?: string;
}

function ProjectLinks({
  githubUrl,
  demoUrl,
  githubLabel = 'Código fuente',
  demoLabel = 'Ver proyecto',
  showIcons = true,
  className = '',
}: ProjectLinksProps) {
  const validGithubUrl = githubUrl?.trim();
  const validDemoUrl = demoUrl?.trim();

  const hasLinks = Boolean(validGithubUrl || validDemoUrl);

  if (!hasLinks) {
    return (
      <div className={`project-links ${className}`.trim()}>
        <span className="project-links__unavailable">
          Enlaces próximamente
        </span>
      </div>
    );
  }

  return (
    <div className={`project-links ${className}`.trim()}>
      {validGithubUrl && (
        <a
          href={validGithubUrl}
          className="project-links__link project-links__link--github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Consultar código fuente en GitHub: ${githubLabel}`}
        >
          {showIcons && (
            <Code2
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}

          <span>{githubLabel}</span>

          {showIcons && (
            <ExternalLink
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}
        </a>
      )}

      {validDemoUrl && (
        <a
          href={validDemoUrl}
          className="project-links__link project-links__link--demo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir demostración del proyecto: ${demoLabel}`}
        >
          {showIcons && (
            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}

          <span>{demoLabel}</span>
        </a>
      )}
    </div>
  );
}

export default ProjectLinks;

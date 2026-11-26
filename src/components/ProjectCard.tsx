import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Project } from '../types/content';
import { ProjectVisual } from './ProjectVisual';
import { Tags } from './UI';
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article
      className="project-card"
      style={{ '--project-accent': project.accent } as CSSProperties}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-visual-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProjectVisual project={project} compact />
      </Link>
      <div className="project-card-content">
        <div className="card-topline">
          <span>
            0{index + 1} / {project.categories.find((c) => c !== 'Featured')}
          </span>
          <span className="status-label">{project.status}</span>
        </div>
        <h3>
          <Link to={`/work/${project.slug}`}>
            {project.title}
            <ArrowUpRight size={21} strokeWidth={1} />
          </Link>
        </h3>
        <p>{project.summary}</p>
        <Tags items={project.stack.slice(0, 4)} />
      </div>
    </article>
  );
}

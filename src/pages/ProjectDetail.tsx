import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CodeXml, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { Eyebrow, Tags, NextChapter } from '../components/UI';
import { useMetadata } from '../hooks/useMetadata';
import NotFound from './NotFound';
export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  useMetadata(
    project?.title || 'Project not found',
    project?.summary || 'This project could not be found.',
  );
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="case-study">
      <header className="case-hero section">
        <Link className="back-link" to="/work">
          <ArrowLeft size={15} /> Back to the archive
        </Link>
        <div className="case-hero-title">
          <div>
            <Eyebrow>{project.categories.find((c) => c !== 'Featured')} / FIELD NOTES</Eyebrow>
            <h1>{project.title}</h1>
            <p className="case-tagline">{project.tagline}</p>
          </div>
          <div>
            <span className="status-label">{project.status}</span>
            <p>{project.summary}</p>
          </div>
        </div>
        <div className="case-quick-meta">
          <Tags items={project.stack} />
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-link">
              <CodeXml size={16} /> Explore the source <ArrowUpRight size={14} />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-link">
              Live project <ExternalLink size={14} />
            </a>
          )}
        </div>
      </header>
      <div className="case-visual">
        <ProjectVisual project={project} />
      </div>
      <section className="section case-body">
        <aside className="case-contents">
          <Eyebrow>INSIDE THIS PROJECT</Eyebrow>
          {[
            ['problem', 'The problem'],
            ['approach', 'The approach'],
            ['architecture', 'Architecture'],
            ['implementation', 'Implementation'],
            ['contribution', 'My contribution'],
            ['reflection', 'Reflection'],
          ].map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
          <span className="case-index-label">
            SOURCE-BASED PROJECT NOTES
            <br />
            REVIEWED OCTOBER 2026
          </span>
        </aside>
        <div className="case-narrative">
          <section id="problem">
            <Eyebrow index="01">THE PROBLEM</Eyebrow>
            <h2>
              What needed
              <br />
              <em>figuring out?</em>
            </h2>
            <p>{project.problem}</p>
          </section>
          <section id="approach">
            <Eyebrow index="02">THE APPROACH</Eyebrow>
            <h2>
              Give the problem
              <br />
              <em>some structure.</em>
            </h2>
            <p>{project.approach}</p>
          </section>
          <section id="architecture">
            <Eyebrow index="03">THE ARCHITECTURE</Eyebrow>
            <h2>How the pieces connect.</h2>
            <ol className="architecture-flow">
              {project.architecture.map((part, i) => (
                <li key={part}>
                  <span>0{i + 1}</span>
                  <strong>{part}</strong>
                </li>
              ))}
            </ol>
            <p className="diagram-note">
              A simplified portfolio schematic of the documented components or proposed scope.
            </p>
          </section>
          <section id="implementation">
            <Eyebrow index="04">WHAT’S DOCUMENTED</Eyebrow>
            <h2>Inside the implementation.</h2>
            <ul className="feature-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="engineering-note">
              <span>ENGINEERING QUESTION</span>
              <p>{project.challenge}</p>
            </div>
          </section>
          <section id="contribution">
            <Eyebrow index="05">MY CONTRIBUTION</Eyebrow>
            <h2>The work, with context.</h2>
            <p>{project.contribution}</p>
          </section>
          <section id="reflection">
            <Eyebrow index="06">LESSONS & NEXT QUESTIONS</Eyebrow>
            <h2>What this opens up.</h2>
            <p>{project.lessons}</p>
            <div className="scope-box">
              <span>STATUS & LIMITATIONS</span>
              <p>{project.limitations}</p>
            </div>
          </section>
          {project.evidence.length > 0 && (
            <section className="case-sources">
              <Eyebrow>IMPLEMENTATION EVIDENCE</Eyebrow>
              {project.evidence.map((url, i) => (
                <a key={url} href={url} target="_blank" rel="noreferrer">
                  {url.split('/').slice(4).join(' / ') || `Repository source ${i + 1}`}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </section>
          )}
        </div>
      </section>
      <div className="section compact-top">
        <NextChapter
          to={`/work/${next.slug}`}
          title={next.title}
          caption="ANOTHER PROBLEM, ANOTHER PERSPECTIVE"
        />
      </div>
    </article>
  );
}

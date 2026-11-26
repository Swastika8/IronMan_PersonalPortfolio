import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, CodeXml, ArrowUpRight } from 'lucide-react';
import { categories, projects } from '../data/projects';
import { profile } from '../data/profile';
import { ProjectCard } from '../components/ProjectCard';
import { PageHeader, Eyebrow } from '../components/UI';
import { useMetadata } from '../hooks/useMetadata';
export default function Work() {
  const [params, setParams] = useSearchParams();
  const filter = params.get('filter') || 'Featured';
  const query = params.get('q') || '';
  const active = categories.find((c) => c === filter) || 'Featured';
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const visible = projects.filter(
    (p) =>
      (active === 'Featured' ? p.featured : p.categories.includes(active)) &&
      `${p.title} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase()),
  );
  useMetadata(
    'Work',
    'Engineering projects, prototypes, concepts, research, and the decisions behind them.',
  );
  return (
    <>
      <PageHeader
        kicker="THE PROJECT ARCHIVE / CODE, CONTEXT & CURIOSITY"
        title={
          <>
            Ideas are a start.
            <br />
            <em>This is the work.</em>
          </>
        }
        description="A collection of systems, experiments, and things I wanted to understand well enough to build. Each one has a status, a scope, and a next question."
      />
      <section className="section compact-top work-page">
        <div className="archive-toolbar">
          <div className="archive-filters" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button key={c} onClick={() => update('filter', c)} aria-pressed={active === c}>
                {c}
              </button>
            ))}
          </div>
          <label className="project-search">
            <Search size={17} />
            <span className="sr-only">Search project titles, descriptions, and technologies</span>
            <input
              value={query}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Find a project or technology"
              type="search"
            />
          </label>
        </div>
        <div className="archive-meta" aria-live="polite">
          <span>
            {String(visible.length).padStart(2, '0')} PROJECT{visible.length === 1 ? '' : 'S'} /{' '}
            {active.toUpperCase()}
          </span>
          <span>PROTOTYPES, NOT PRETENSE.</span>
        </div>
        {visible.length ? (
          <div className="project-grid">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={32} strokeWidth={1} />
            <h2>No signal on this frequency.</h2>
            <p>Try another category or a different search.</p>
            <button className="button button-outline" onClick={() => setParams({})}>
              <X size={15} />
              Clear filters
            </button>
          </div>
        )}
        <div className="archive-footer">
          <div>
            <Eyebrow>THERE IS ALWAYS ANOTHER BRANCH</Eyebrow>
            <p>Smaller experiments and the work in between live on GitHub.</p>
          </div>
          <a
            className="button button-outline"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <CodeXml size={17} /> Open GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="scope-note">
          Project visuals are original schematics, not screenshots. Status labels distinguish public
          implementations, prototypes, coursework, research drafts, and concepts.{' '}
          <Link to="/credits">Sources & content notes</Link>.
        </p>
      </section>
    </>
  );
}

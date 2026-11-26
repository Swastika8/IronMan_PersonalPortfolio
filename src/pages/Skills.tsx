import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Network, List, ArrowUpRight } from 'lucide-react';
import type { SkillLevel } from '../types/content';
import { skillGroups } from '../data/skills';
import { PageHeader, Eyebrow, NextChapter } from '../components/UI';
import { useMetadata } from '../hooks/useMetadata';
const levels: SkillLevel[] = ['Built with', 'Practiced', 'Currently learning', 'Interested in'];
const levelClass = (level: SkillLevel) => level.toLowerCase().replaceAll(' ', '-');
export default function Skills() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<'map' | 'list'>('map');
  const [level, setLevel] = useState<SkillLevel | null>(null);
  const group = skillGroups[selected];
  const filtered = (skills: typeof group.skills) =>
    skills.filter((s) => !level || s.level === level);
  useMetadata(
    'Engineering Map',
    'Tools I have built with, concepts I have practiced, and what I am learning next. No arbitrary proficiency bars.',
  );
  return (
    <>
      <PageHeader
        kicker="THE ENGINEERING MAP / FOUNDATIONS & FRONTIERS"
        title={
          <>
            What I know.
            <br />
            <em>What I’m growing into.</em>
          </>
        }
        description="A living inventory, not a wall of logos. Experience varies by project. These labels describe evidence and direction, not mastery."
      />
      <section className="section compact-top skills-page">
        <div className="skills-toolbar">
          <div className="skill-level-filter" aria-label="Filter skills by experience">
            <button aria-pressed={!level} onClick={() => setLevel(null)}>
              All levels
            </button>
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(level === l ? null : l)}
                aria-pressed={level === l}
              >
                <i className={levelClass(l)} />
                {l}
              </button>
            ))}
          </div>
          <div className="view-toggle" aria-label="Skills display">
            <button aria-pressed={view === 'map'} onClick={() => setView('map')}>
              <Network size={15} />
              Map
            </button>
            <button aria-pressed={view === 'list'} onClick={() => setView('list')}>
              <List size={15} />
              Readable list
            </button>
          </div>
        </div>
        {view === 'map' ? (
          <div className="skills-map">
            <div className="skill-domain-list" aria-label="Engineering disciplines">
              <span className="eyebrow">SELECT A SYSTEM</span>
              {skillGroups.map((g, i) => (
                <button key={g.name} aria-pressed={selected === i} onClick={() => setSelected(i)}>
                  <span>{g.icon}</span>
                  <strong>{g.name}</strong>
                  <i />
                </button>
              ))}
            </div>
            <article className="skill-inspector" aria-live="polite">
              <Eyebrow>SYSTEM / {group.icon}</Eyebrow>
              <h2>{group.name}</h2>
              <p>{group.description}</p>
              <div className="skill-entries">
                {filtered(group.skills).map((s) => (
                  <div key={s.name}>
                    <span>
                      <i className={levelClass(s.level)} />
                      {s.name}
                    </span>
                    <small>{s.level}</small>
                    {s.evidence && (
                      <Link
                        to={`/work/${s.evidence}`}
                        aria-label={`Project evidence for ${s.name}`}
                      >
                        <ArrowUpRight size={14} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
              {!filtered(group.skills).length && (
                <p className="empty-skill">
                  No tools are listed at this level for this discipline. Try another level or
                  explore the readable list.
                </p>
              )}
            </article>
          </div>
        ) : (
          <div className="skills-readable-list">
            {skillGroups.map((g) => (
              <article key={g.name}>
                <Eyebrow>{g.icon} / ENGINEERING</Eyebrow>
                <h2>{g.name}</h2>
                <p>{g.description}</p>
                <div className="skill-entries">
                  {filtered(g.skills).map((s) => (
                    <div key={s.name}>
                      <span>
                        <i className={levelClass(s.level)} />
                        {s.name}
                      </span>
                      <small>{s.level}</small>
                      {s.evidence && (
                        <Link
                          to={`/work/${s.evidence}`}
                          aria-label={`Project evidence for ${s.name}`}
                        >
                          <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
                {!filtered(g.skills).length && (
                  <p className="empty-skill">No entries at this level.</p>
                )}
              </article>
            ))}
          </div>
        )}
        <div className="skill-roadmap">
          <Eyebrow>HOW I WANT TO GROW</Eyebrow>
          <h2>
            Depth first.
            <br />
            <em>Then a wider horizon.</em>
          </h2>
          <div>
            {[
              {
                n: '01',
                title: 'Strengthen the fundamentals',
                text: 'DSA, Java, SQL, databases, and the ability to explain a technical decision.',
              },
              {
                n: '02',
                title: 'Build dependable applications',
                text: 'Backend boundaries, validation, testing, authentication, and thoughtful interfaces.',
              },
              {
                n: '03',
                title: 'Understand the whole system',
                text: 'Cloud, networking, operations, deployment, and the tradeoffs behind system design.',
              },
            ].map((r) => (
              <article key={r.n}>
                <span>{r.n}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </div>
        <NextChapter to="/experience" title="The journey behind the tools." />
      </section>
    </>
  );
}

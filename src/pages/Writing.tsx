import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, FileText } from 'lucide-react';
import { PageHeader, Eyebrow, NextChapter } from '../components/UI';
import { writingEntries } from '../data/writing';
import { useMetadata } from '../hooks/useMetadata';
import NotFound from './NotFound';
export function Writing() {
  useMetadata(
    'Writing & Research',
    'Portfolio reflections, research drafts, and ideas that need room beyond a code editor.',
  );
  return (
    <>
      <PageHeader
        kicker="NOTES FROM THE UNIVERSE / WORDS & QUESTIONS"
        title={
          <>
            A different
            <br />
            <em>kind of syntax.</em>
          </>
        }
        description="Reflections, research, and ideas that need a little more room. Status matters here too: a draft is a draft, and a personal note is a personal note."
      />
      <section className="section compact-top writing-page">
        <div className="writing-index">
          {writingEntries.map((entry, i) => (
            <Link key={entry.slug} to={`/writing/${entry.slug}`}>
              <span className="writing-number">0{i + 1}</span>
              <div>
                <Eyebrow>{entry.type}</Eyebrow>
                <h2>{entry.title}</h2>
                <p>{entry.excerpt}</p>
                <span className="writing-status">{entry.status} · Edited for this portfolio</span>
              </div>
              <ArrowUpRight size={25} strokeWidth={1} />
            </Link>
          ))}
        </div>
        <div className="research-feature">
          <div className="research-symbol" aria-hidden="true">
            <FileText size={65} strokeWidth={0.6} />
            <span>
              QUESTION
              <br />
              MODEL
              <br />
              EVALUATE
            </span>
          </div>
          <div>
            <Eyebrow>RESEARCH / ACADEMIC DRAFT</Eyebrow>
            <h2>Inflation forecasting.</h2>
            <p>
              A research project around time-series forecasting and evaluation. The public
              repository discusses sequence-model experiments and explainability. Publication status
              and individual contribution remain unconfirmed.
            </p>
            <span className="status-label">Research draft · Not presented as published</span>
            <Link to="/work/inflation-forecasting" className="text-link">
              Read the project notes
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <p className="writing-note">
          Poetry and other original pieces will appear here when selected for publication. No
          external publication, peer review, or award is implied by the notes above.
        </p>
        <NextChapter to="/about" title="Meet the person between the lines." />
      </section>
    </>
  );
}
export function WritingArticle() {
  const { slug } = useParams();
  const entry = writingEntries.find((w) => w.slug === slug);
  useMetadata(entry?.title || 'Note not found', entry?.excerpt || 'This note has not been found.');
  if (!entry) return <NotFound />;
  const next = writingEntries[(writingEntries.indexOf(entry) + 1) % writingEntries.length];
  return (
    <article className="section writing-article">
      <Link to="/writing" className="back-link">
        <ArrowLeft size={14} />
        All writing
      </Link>
      <header>
        <Eyebrow>{entry.type} / PERSONAL NOTE</Eyebrow>
        <h1>{entry.title}</h1>
        <p>{entry.excerpt}</p>
        <span>SWASTIKA SINHA · EDITED PORTFOLIO REFLECTION</span>
      </header>
      <div className="article-prose">
        {entry.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="article-colophon">
        <span>ABOUT THIS NOTE</span>
        <p>
          Adapted for this portfolio from the supplied personal brief and vault themes. No invented
          memories or externally published status.
        </p>
      </div>
      <NextChapter to={`/writing/${next.slug}`} title={next.title} caption="ANOTHER OPEN TAB" />
    </article>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader, Eyebrow, Tags, NextChapter } from '../components/UI';
import { timeline } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';
export default function Experience() {
  useMetadata(
    'Journey & Experience',
    'Education, confirmed internship details, design work, and where the learning is headed.',
  );
  return (
    <>
      <PageHeader
        kicker="MY JOURNEY / PEOPLE, PRACTICE & POSSIBILITY"
        title={
          <>
            Not a straight line.
            <br />
            <em>Still moving forward.</em>
          </>
        }
        description="Education, work, design, and the experiences that are helping me become an engineer. A timeline with room for the next chapter."
      />
      <section className="section compact-top journey-page">
        <div className="journey-timeline">
          {timeline.map((entry, i) => (
            <article key={entry.title}>
              <div className="journey-date">
                <span>{entry.period}</span>
                <small>0{i + 1}</small>
              </div>
              <span className="journey-node" />
              <div className="journey-content">
                <Eyebrow>{entry.type}</Eyebrow>
                <h2>{entry.title}</h2>
                <p>{entry.description}</p>
                <Tags items={entry.tags} />
              </div>
            </article>
          ))}
        </div>
        <div className="journey-beyond">
          <Eyebrow>MORE THAN A ROLE TITLE</Eyebrow>
          <h2>
            Designing, communicating,
            <br />
            <em>and showing up.</em>
          </h2>
          <p>
            ITSA and department magazine work are part of my story alongside code. The vault also
            includes research-club activities, branding concepts, and student events. Specific
            titles, dates, and public artifacts will be added as those records are confirmed.
          </p>
          <Link to="/creative" className="text-link">
            Explore the creative work
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="scope-box">
          <span>A NOTE ON EXPERIENCE</span>
          <p>
            Only confirmed personal details are presented as experience. Opportunities, referrals,
            certificates awaiting verification, and unconfirmed awards are not listed as completed
            roles or achievements.
          </p>
        </div>
        <NextChapter to="/skills" title="The engineering underneath." />
      </section>
    </>
  );
}

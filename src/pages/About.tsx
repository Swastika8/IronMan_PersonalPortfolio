import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CodeXml, Palette, BookOpen, Globe, Music2, Orbit } from 'lucide-react';
import { PageHeader, Eyebrow, SectionHeading, NextChapter } from '../components/UI';
import { InfluenceArt } from '../components/Companions';
import { influences } from '../data/influences';
import { profile } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';
export default function About() {
  const [selected, setSelected] = useState(0);
  const influence = influences[selected];
  useMetadata(
    'About Swastika',
    'The person behind the code. Engineering, creativity, Marvel, anime, and a curiosity that refuses to stay in one lane.',
  );
  return (
    <>
      <PageHeader
        kicker="THE PERSON BEHIND THE PULL REQUEST"
        title={
          <>
            A little context.
            <br />
            <em>A lot of open tabs.</em>
          </>
        }
        description="I’m Swastika, an Information Technology student at PCCOE, Pune. Software engineering is where I’m headed. Curiosity is how I’m getting there."
      />
      <section className="section compact-top about-intro">
        <div className="about-margin">
          <span>WHO I AM</span>
          <div className="about-identity-symbol" aria-hidden="true">
            ✳
          </div>
          <p>
            {profile.degree}
            <br />
            {profile.collegeShort}
            <br />
            {profile.graduation}
          </p>
        </div>
        <div className="about-prose">
          <p className="large-prose">
            I love engineering. I also find it almost impossible to be interested in{' '}
            <em>just one thing.</em>
          </p>
          <p>
            Some days that means working through an algorithm or understanding a backend. Other
            days, it means refining an interface, studying Japanese, writing something, or
            disappearing into an idea I didn’t know I needed to explore.
          </p>
          <p>
            I want to become an engineer who can build useful systems and understand the decisions
            behind them. I also want to keep the parts of myself that don’t fit neatly inside a job
            title.
          </p>
          <p>
            That is why this space exists: the things I’ve built, the stories that shaped me, and
            the things I’m still figuring out.
          </p>
          <div className="about-values">
            {[
              { title: 'Ask why.', text: 'Understand before assuming.' },
              { title: 'Make something.', text: 'Give the question a prototype.' },
              { title: 'Stay open.', text: 'There is more than one way to grow.' },
            ].map((v) => (
              <article key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section origin-story">
        <Eyebrow>THE FIRST SPARK / ENGINEERING</Eyebrow>
        <div className="origin-story-grid">
          <h2>
            Some origin stories
            <br />
            start in a lab.
            <br />
            <em>Mine had a suit of armor.</em>
          </h2>
          <div>
            <p>
              Tony Stark / Iron Man inspired me to become an engineer. The idea that curiosity could
              become something you build made technology feel exciting and possible.
            </p>
            <p>
              Marvel has been part of my life since childhood. Those stories were not separate from
              the person I was becoming. They were part of what made me ask questions.
            </p>
            <p>
              Software became a place to take that instinct seriously: look at a problem, try
              something, understand what broke, and return to the work.
            </p>
          </div>
        </div>
      </section>
      <section id="influences" className="section influence-section">
        <SectionHeading
          kicker="THE THINGS THAT MADE ME"
          title={
            <>
              Fictional worlds.
              <br />
              <em>Very real influence.</em>
            </>
          }
          description="A few characters I carry with me, and what I see in them. Their place here is personal."
        />
        <div className="influence-system">
          <div className="influence-selector" aria-label="Choose an influence">
            {influences.map((f, i) => (
              <button key={f.id} onClick={() => setSelected(i)} aria-pressed={selected === i}>
                <span>0{i + 1}</span>
                <strong>{f.name}</strong>
                <small>{f.world}</small>
                <span className="influence-select-dot" style={{ background: f.accent }} />
              </button>
            ))}
          </div>
          <article
            className="influence-panel"
            style={{ '--influence-accent': influence.accent } as CSSProperties}
            aria-live="polite"
          >
            <InfluenceArt
              key={influence.id}
              id={influence.id}
              symbol={influence.symbol}
              accent={influence.accent}
            />
            <Eyebrow>{influence.world}</Eyebrow>
            <h3>{influence.theme}</h3>
            <p>{influence.statement}</p>
            <span className="influence-caption">PERSONAL REFLECTION / ORIGINAL SYMBOLIC MOTIF</span>
          </article>
        </div>
      </section>
      <section id="outside" className="section outside-page">
        <SectionHeading
          kicker="OUTSIDE THE IDE"
          title={
            <>
              The rest
              <br />
              <em>of the constellation.</em>
            </>
          }
        />
        <div className="outside-grid">
          {[
            {
              icon: Palette,
              title: 'Visual design',
              text: 'Figma, Canva, posters, branding, and editorial work. Sometimes the most useful engineering question is how something feels to the person using it.',
              to: '/creative',
              link: 'The creative side',
            },
            {
              icon: BookOpen,
              title: 'Writing',
              text: 'Poems, reflections, and ideas that need a different kind of space. I write poetry under the name Annelise Vale.',
              to: '/writing',
              link: 'Notes & research',
            },
            {
              icon: Globe,
              title: 'Japanese & beyond',
              text: 'I’m studying Japanese and interested in an international engineering career. A learning journey, with no fluency or certification claim attached.',
            },
            {
              icon: Music2,
              title: 'A little soundtrack',
              text: 'Music is one of my open tabs. Tame Impala belongs in that rotation. No autoplay here—just room for a soundtrack.',
              url: 'https://tameimpala.com',
              link: 'Tame Impala',
            },
            {
              icon: Orbit,
              title: 'Anime, Marvel & movies',
              text: 'Stories I grew up with, worlds I return to, and characters that make me think about effort, responsibility, and youth.',
            },
            {
              icon: CodeXml,
              title: 'The next question',
              text: 'Backend systems, cloud, AI-integrated applications, and all the fields I have not tried yet. The point is to keep discovering.',
            },
          ].map((item) => (
            <article key={item.title}>
              <item.icon size={24} strokeWidth={1} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.to && (
                <Link to={item.to} className="text-link">
                  {item.link}
                  <ArrowUpRight size={14} />
                </Link>
              )}
              {item.url && (
                <a href={item.url} target="_blank" rel="noreferrer" className="text-link">
                  {item.link}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <div className="section compact-top">
        <NextChapter to="/work" title="Back to the things I build." />
      </div>
    </>
  );
}

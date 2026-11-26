import { Link } from 'react-router-dom';
import { ArrowUpRight, CodeXml, FileText, Music2, Globe, BookOpen, Palette } from 'lucide-react';
import { IdentityOrbit } from '../components/IdentityOrbit';
import { HeroCompanion } from '../components/Companions';
import { Starfield } from '../components/Starfield';
import { IronManStage } from '../components/IronManStage';
import { Eyebrow, SectionHeading, NextChapter } from '../components/UI';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import { currentFocus, profile } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';
export default function Home() {
  useMetadata(
    'Swastika Sinha',
    'I was never just one thing. Software engineering, design, stories, and the things that made me.',
  );
  return (
    <>
      <section className="armor-bay" aria-labelledby="home-title">
        <Starfield />
        <div className="bay-topline">
          <span>THE SWASTIKA UNIVERSE</span>
          <span>PERSONAL ARMOR BAY</span>
        </div>
        <div className="bay-layout">
          <div className="bay-intro">
            <Eyebrow>ENGINEER BY CURIOSITY.</Eyebrow>
            <h1 id="home-title">
              SWASTIKA <span>SINHA.</span>
            </h1>
            <p className="bay-role">{profile.role}</p>
            <p className="bay-manifesto">
              I was never
              <br />
              just <em>one thing.</em>
            </p>
            <p className="bay-description">{profile.motto}</p>
            <Link to="/work" className="button button-armor">
              Explore my work
            </Link>
            <div className="bay-quick-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <CodeXml size={16} /> GitHub
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                <FileText size={16} /> Résumé
              </a>
            </div>
          </div>
          <IronManStage />
          <aside className="bay-notes" aria-label="Meet the engineer">
            <div className="bay-origin-note">
              <span className="bay-note-label">WHY THE SUIT?</span>
              <h2>
                It started
                <br />
                with <em>Iron Man.</em>
              </h2>
              <p>
                Tony Stark made me want to become an engineer. The curiosity stayed. Now I build
                with it.
              </p>
              <Link to="/about">My origin story</Link>
            </div>
            <nav className="bay-destinations" aria-label="Explore the universe">
              <Link to="/skills">
                <span>THE TOOLKIT</span>
                <strong>Engineering</strong>
                <CodeXml size={18} />
              </Link>
              <Link to="/experience">
                <span>THE JOURNEY</span>
                <strong>Experience</strong>
                <Globe size={18} />
              </Link>
              <Link to="/creative">
                <span>BEYOND THE CODE</span>
                <strong>Creative world</strong>
                <Palette size={18} />
              </Link>
            </nav>
          </aside>
        </div>
        <div className="bay-baseline">
          <span>
            PUNE, INDIA <b>/</b> B.TECH IT · PCCOE
          </span>
          <a href="#selected-work">ENTER THE WORKSHOP</a>
          <span>BUILT WITH CURIOSITY.</span>
        </div>
      </section>
      <section className="intro-strip">
        <span className="eyebrow">FROM THE ARMOR BAY TO THE EDITOR</span>
        <p>
          Engineering is the foundation.
          <br />
          <em>Curiosity is the connecting thread.</em>
        </p>
        <span className="intro-mark" aria-hidden="true">
          ✳
        </span>
      </section>
      <section id="selected-work" className="section">
        <SectionHeading
          index="01"
          kicker="FROM MY WORKSHOP"
          title={
            <>
              Some things I’ve
              <br />
              <em>sent into the world.</em>
            </>
          }
          description="Systems, interfaces, and experiments. The work is real; the learning is ongoing."
        />
        <div className="project-grid featured-grid">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <ProjectCard project={p} index={i} key={p.slug} />
            ))}
        </div>
        <div className="section-tail">
          <p>Different problems. The same instinct to figure it out.</p>
          <Link to="/work" className="text-link">
            Open the project archive <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="engineering-glimpse section">
        <div>
          <Eyebrow index="02">UNDER THE SURFACE</Eyebrow>
          <h2>
            Not just how it looks.
            <br />
            <em>How it holds together.</em>
          </h2>
          <p>
            I’m building toward backend and full-stack engineering, with an interest in databases,
            cloud, and the decisions that make systems dependable.
          </p>
          <Link to="/skills" className="text-link">
            Explore my engineering map <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="engineering-list">
          {[
            {
              n: '01',
              title: 'Interfaces',
              tools: 'React · TypeScript · Three.js',
              to: '/work/orion',
            },
            {
              n: '02',
              title: 'Systems',
              tools: 'Node.js · Express · REST APIs',
              to: '/work/loan-management',
            },
            { n: '03', title: 'Data', tools: 'PostgreSQL · Python · ETL', to: '/work/enola' },
            {
              n: '04',
              title: 'Foundations',
              tools: 'C++ · DSA · A lot of why',
              to: '/work/algorithms',
            },
          ].map((s) => (
            <Link key={s.n} to={s.to}>
              <span>{s.n}</span>
              <div>
                <strong>{s.title}</strong>
                <small>{s.tools}</small>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>
      <section className="origin-teaser section">
        <div className="origin-core" aria-hidden="true">
          <span />
          <span />
          <span />
          <i>✳</i>
        </div>
        <div>
          <Eyebrow index="03">THE THINGS THAT MADE ME</Eyebrow>
          <h2>
            Before the first line of code,
            <br />
            <em>there was a spark.</em>
          </h2>
          <p>
            Tony Stark made engineering feel possible. Marvel, anime, and the worlds I grew up with
            became part of the way I think about building, trying, and becoming.
          </p>
          <Link to="/about#influences" className="text-link">
            A few of my origin stories <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="section identity-workshop">
        <div>
          <Eyebrow>MORE THAN THE SUIT</Eyebrow>
          <h2>
            One universe.
            <br />
            <em>Many ways to build.</em>
          </h2>
          <p>
            Engineer, designer, storyteller, Marvel kid. Pick a side of my orbit. They all belong
            here.
          </p>
          <Link to="/about" className="text-link">
            Meet the human behind the armor
          </Link>
          <div className="workshop-companion-home">
            <HeroCompanion />
          </div>
        </div>
        <IdentityOrbit />
      </section>
      <section className="section outside-preview">
        <SectionHeading
          index="04"
          kicker="OUTSIDE THE IDE"
          title={
            <>
              A few more
              <br />
              <em>open tabs.</em>
            </>
          }
          description="The interesting parts of life rarely stay inside one category."
        />
        <div className="interest-strips">
          {[
            {
              icon: Palette,
              label: 'DESIGN',
              text: 'Sometimes the problem is a feeling.',
              to: '/creative',
            },
            {
              icon: BookOpen,
              label: 'WRITING',
              text: 'A different kind of syntax.',
              to: '/writing',
            },
            {
              icon: Globe,
              label: 'JAPANESE',
              text: 'One more way to see the world.',
              to: '/about#outside',
            },
            {
              icon: Music2,
              label: 'MUSIC & STORIES',
              text: 'Somewhere between Tame Impala and a new episode.',
              to: '/about#outside',
            },
          ].map((s) => (
            <Link to={s.to} key={s.label}>
              <s.icon size={19} strokeWidth={1.3} />
              <span>{s.label}</span>
              <p>{s.text}</p>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="currently-section section">
        <Eyebrow>THE UNIVERSE, CURRENTLY</Eyebrow>
        <div>
          {currentFocus.map((f) => (
            <article key={f.label}>
              <span>{f.label}</span>
              <h3>{f.value}</h3>
              <p>{f.note}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="section home-next">
        <NextChapter
          to="/contact"
          title="The next good conversation."
          caption="NO FINAL FORM. JUST A NEXT CHAPTER."
        />
      </div>
    </>
  );
}

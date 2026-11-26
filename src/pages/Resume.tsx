import { Link } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useMetadata } from '../hooks/useMetadata';
export default function Resume() {
  useMetadata(
    'Portfolio Résumé',
    'A concise, printable résumé view drawn from confirmed portfolio details.',
  );
  return (
    <section className="section resume-page">
      <div className="resume-controls">
        <Link className="back-link" to="/contact">
          <ArrowLeft size={14} />
          Back to contact
        </Link>
        <button className="button button-gold" onClick={() => window.print()}>
          <Printer size={16} />
          Print / save PDF
        </button>
      </div>
      <article className="resume-document">
        <header>
          <h1>{profile.name}</h1>
          <p>Information Technology student · Software engineer in progress</p>
          <div>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>Pune, India</span>
            <a href={profile.github}>github.com/Swastika8</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </header>
        <section>
          <h2>Profile</h2>
          <p>
            B.Tech Information Technology student interested in software engineering, backend
            systems, full-stack applications, databases, and cloud. Project work includes
            interactive visualization, campus knowledge software, data migration, and role-based
            applications.
          </p>
        </section>
        <section>
          <h2>Education</h2>
          <div className="resume-line">
            <strong>Pimpri Chinchwad College of Engineering, Pune</strong>
            <span>Expected 2028</span>
          </div>
          <p>B.Tech · Information Technology</p>
        </section>
        <section>
          <h2>Experience</h2>
          <div className="resume-line">
            <strong>AMNS Khopoli — Internship</strong>
            <span>June 2026</span>
          </div>
          <p>
            Work on employee-facing web interfaces and a site-access launcher ecosystem. This résumé
            uses a public summary; employer-confidential code, data, and operational details are
            excluded.
          </p>
        </section>
        <section>
          <h2>Selected projects</h2>
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <div className="resume-project" key={p.slug}>
                <div className="resume-line">
                  <strong>{p.title}</strong>
                  <span>{p.status}</span>
                </div>
                <p>{p.summary}</p>
                <small>{p.stack.slice(0, 6).join(' · ')}</small>
                {p.repo && <a href={p.repo}>{p.repo.replace('https://', '')}</a>}
              </div>
            ))}
        </section>
        <section>
          <h2>Tools & foundations</h2>
          <p>
            Project evidence includes React, TypeScript, JavaScript, Node.js, Express, PostgreSQL,
            Prisma, Python, pandas, Streamlit, SQLAlchemy, and Three.js. C++ algorithms are
            represented through coursework. Experience varies by project.
          </p>
        </section>
        <section>
          <h2>Design & interests</h2>
          <p>
            ITSA Design Team selection; involvement in department magazine design. Figma, Canva,
            visual communication, writing, and Japanese language learning.
          </p>
        </section>
        <footer>
          Portfolio résumé · October 2026 · Final role wording and individual project contribution
          notes remain editable.
        </footer>
      </article>
      <p className="resume-help">
        Use your browser’s print dialog to save this view as a PDF. A separately reviewed résumé
        file can be added later.
      </p>
    </section>
  );
}

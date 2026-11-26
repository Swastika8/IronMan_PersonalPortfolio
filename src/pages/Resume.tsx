import { Download, FileText } from 'lucide-react';
import { PageHeader } from '../components/UI';
import { profile } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';

export default function Resume() {
  useMetadata('Résumé', 'Swastika Sinha’s résumé. View or download the PDF.');
  return (
    <>
      <PageHeader
        kicker="EXPERIENCE / PROJECTS / EDUCATION"
        title={
          <>
            A closer look.
            <br />
            <em>My résumé.</em>
          </>
        }
        description="My experience, engineering projects, and the foundations I’m building on."
      />
      <section className="section compact-top resume-pdf-page" aria-label="Résumé document">
        <div className="resume-pdf-actions">
          <a className="button button-gold" href={profile.resume} target="_blank" rel="noreferrer">
            <FileText size={17} /> Open résumé PDF
          </a>
          <a
            className="button button-outline"
            href={profile.resume}
            download="Swastika-Sinha-Resume.pdf"
          >
            <Download size={17} /> Download résumé
          </a>
        </div>
        <object
          className="resume-pdf-frame"
          data={profile.resume}
          type="application/pdf"
          aria-label="Swastika Sinha résumé PDF"
        >
          <div className="resume-pdf-fallback">
            <FileText size={36} />
            <h2>Your next read.</h2>
            <p>This browser can open the résumé in a separate tab.</p>
            <a
              className="button button-gold"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              View the résumé PDF
            </a>
          </div>
        </object>
      </section>
    </>
  );
}

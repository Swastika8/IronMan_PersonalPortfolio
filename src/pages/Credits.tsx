import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, Eyebrow } from '../components/UI';
import { profile } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';
export default function Credits() {
  useMetadata(
    'Credits & Sources',
    'How this portfolio handles original visuals, fandom references, project evidence, drafts, and media.',
  );
  return (
    <>
      <PageHeader
        kicker="CREDITS / THE SMALL PRINT, WITH INTENTION"
        title={
          <>
            A universe
            <br />
            <em>with its sources intact.</em>
          </>
        }
        description="Original visuals, clear attribution, and a distinction between what exists, what is planned, and what is still being verified."
      />
      <section className="section compact-top credits-page">
        <article>
          <Eyebrow>01 / CONTENT</Eyebrow>
          <h2>Personal brief & project evidence.</h2>
          <p>
            Public copy draws from Swastika’s supplied brief, selected vault themes, confirmed
            details from this conversation, and public GitHub repositories. The full vault and
            private notes are not included in the site.
          </p>
          <p>
            Case studies link to their implementation evidence. A public repository does not
            establish sole authorship or production usage; contribution notes and limitations are
            made explicit.
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">
            Swastika’s GitHub
            <ArrowUpRight size={14} />
          </a>
        </article>
        <article>
          <Eyebrow>02 / VISUALS & CHARACTERS</Eyebrow>
          <h2>Original motifs. Real influences.</h2>
          <p>
            The central Iron Man sculpture and its fallback illustration were built for this
            portfolio with original geometry and vector artwork. The armor-bay direction draws from
            Swastika’s earlier Iron Man portfolio. No third-party model was imported.
          </p>
          <p>
            The workshop robot, hanging web companion, orbit geometry, and project diagrams are
            original code-based portfolio visuals. These visuals are not official character art or
            actual project screenshots.
          </p>
          <p>
            Iron Man, Spider-Man, My Hero Academia characters, and Satoru Gojo are discussed as
            personal influences. This independent portfolio is not affiliated with or endorsed by
            their rights holders.
          </p>
          <p>
            Pinterest references were researched for visual direction. No discovered fan art has
            been republished; artwork with unverified permission remains excluded. Approved assets
            can be added through the character configuration later.
          </p>
        </article>
        <article>
          <Eyebrow>03 / TYPOGRAPHY</Eyebrow>
          <h2>DM Sans & Instrument Serif.</h2>
          <p>
            Fonts are served locally. DM Sans and Instrument Serif are distributed under the SIL
            Open Font License.
          </p>
          <div className="credits-links">
            <a href="/assets/fonts/dmsans-LICENSE.txt" target="_blank" rel="noreferrer">
              DM Sans license
              <ArrowUpRight size={14} />
            </a>
            <a href="/assets/fonts/instrumentserif-LICENSE.txt" target="_blank" rel="noreferrer">
              Instrument Serif license
              <ArrowUpRight size={14} />
            </a>
          </div>
        </article>
        <article>
          <Eyebrow>04 / MUSIC & WRITING</Eyebrow>
          <h2>Links, not unlicensed media.</h2>
          <p>
            No music autoplays or commercial songs are distributed. Music references link to the
            artist’s own site. Portfolio reflections are edited notes based on supplied themes; they
            are not presented as externally published essays or poetry.
          </p>
          <p>
            Research is labeled as a draft until publication status and authorship are confirmed.
          </p>
        </article>
        <article>
          <Eyebrow>05 / ACCESSIBILITY & MOTION</Eyebrow>
          <h2>Room for a quieter orbit.</h2>
          <p>
            Decorative effects can be toggled in the header. Operating-system reduced-motion
            preferences take priority. Main content and navigation remain available without
            animation, character art, or 3D rendering.
          </p>
          <Link className="text-link" to="/contact">
            Get in touch
            <ArrowUpRight size={14} />
          </Link>
        </article>
      </section>
    </>
  );
}

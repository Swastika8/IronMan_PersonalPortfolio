import { Link } from 'react-router-dom';
import { ArrowUpRight, Palette, PenTool, Layers } from 'lucide-react';
import { PageHeader, Eyebrow, SectionHeading, NextChapter } from '../components/UI';
import { ProjectVisual } from '../components/ProjectVisual';
import { projects } from '../data/projects';
import { useMetadata } from '../hooks/useMetadata';
export default function Creative() {
  useMetadata(
    'Creative Work',
    'Visual design, editorial work, branding concepts, and another side of the engineer.',
  );
  const centaura = projects.find((p) => p.slug === 'centaura')!;
  return (
    <>
      <PageHeader
        kicker="THE DESIGN LAB / ANOTHER WAY TO THINK"
        title={
          <>
            Some ideas need code.
            <br />
            <em>Some need a canvas.</em>
          </>
        }
        description="Visual design, branding, posters, and editorial work. A space for the part of engineering that notices hierarchy, communication, and feeling."
      />
      <section className="section compact-top creative-page">
        <div className="creative-feature">
          <div className="creative-art">
            <ProjectVisual project={centaura} />
            <span>ORIGINAL PORTFOLIO TREATMENT / FINAL ARTWORK PENDING</span>
          </div>
          <div>
            <Eyebrow>01 / BRAND CONCEPT</Eyebrow>
            <h2>CENTAURA</h2>
            <p className="creative-tagline">
              A fragrance idea
              <br />
              <em>you could wear.</em>
            </p>
            <p>
              A brand concept around refillable bracelets and AuraPods, with an identity, brochure,
              packaging, and campaign direction recorded in the vault.
            </p>
            <span className="status-label">Concept / artifact review pending</span>
            <Link to="/work/centaura" className="text-link">
              Explore the concept
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="creative-practice">
          <SectionHeading
            kicker="DESIGN, IN PRACTICE"
            title={
              <>
                Make the message
                <br />
                <em>feel like itself.</em>
              </>
            }
          />
          <div>
            {[
              {
                icon: Palette,
                title: 'Visual communication',
                text: 'ITSA Design Team work, posters, and department visual communication. Figma and Canva are part of my creative toolkit.',
              },
              {
                icon: Layers,
                title: 'Editorial thinking',
                text: 'Involvement in IT department magazine design. Final publication pages and team credits will be added when approved.',
              },
              {
                icon: PenTool,
                title: 'Ideas in development',
                text: 'The vault includes research-club poster work, identity explorations, and photography concepts. Public artifacts and exact credits are still being gathered.',
              },
            ].map((p) => (
              <article key={p.title}>
                <p.icon size={25} strokeWidth={1} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="creative-empty">
          <span aria-hidden="true">
            Aa<span>✳</span>
          </span>
          <div>
            <Eyebrow>SPACE FOR THE ACTUAL WORK</Eyebrow>
            <h3>
              Good work deserves
              <br />
              its real artifacts.
            </h3>
            <p>
              This gallery will grow with approved posters, magazine spreads, brand assets, and
              project photographs. The current visual studies are labeled as portfolio treatments.
            </p>
          </div>
        </div>
        <NextChapter to="/writing" title="A different kind of syntax." />
      </section>
    </>
  );
}

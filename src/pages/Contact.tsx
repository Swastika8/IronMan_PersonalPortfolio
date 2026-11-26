import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Copy, Check, CodeXml, FileText, Mail } from 'lucide-react';
import { PageHeader, Eyebrow } from '../components/UI';
import { profile } from '../data/profile';
import { useMetadata } from '../hooks/useMetadata';
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  useMetadata(
    'Contact',
    'A good conversation is a good place to start. Get in touch with Swastika Sinha.',
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };
  return (
    <>
      <PageHeader
        kicker="THE NEXT CHAPTER / STARTS WITH A CONVERSATION"
        title={
          <>
            Something
            <br />
            <em>worth building?</em>
          </>
        }
        description="An interesting problem, a thoughtful collaboration, an internship, or a shared curiosity. I’d like to hear about it."
      />
      <section className="section compact-top contact-page">
        <div className="contact-main">
          <Eyebrow>DIRECT LINE</Eyebrow>
          <div className="email-line">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'}>
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <p className="copy-status" role="status">
            {copyError
              ? 'Copy is unavailable here. You can select the email address above or open your email app.'
              : copied
                ? 'Email copied. Ready when you are.'
                : 'Pune, India · Curious about what comes next.'}
          </p>
          <a className="button button-gold" href={`mailto:${profile.email}`}>
            <Mail size={16} />
            Open your email app
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="contact-links-grid">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <CodeXml size={22} strokeWidth={1} />
            <span>
              <strong>GitHub</strong>
              <small>The code, experiments, and branches in between.</small>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="linkedin-mark">in</span>
            <span>
              <strong>LinkedIn</strong>
              <small>The professional side of the universe.</small>
            </span>
            <ArrowUpRight size={20} />
          </a>
          <Link to="/resume">
            <FileText size={22} strokeWidth={1} />
            <span>
              <strong>Résumé</strong>
              <small>A concise, printable view of my portfolio.</small>
            </span>
            <ArrowUpRight size={20} />
          </Link>
        </div>
        <div className="contact-closing">
          <span aria-hidden="true">✳</span>
          <p>
            Still building.
            <br />
            Still learning.
            <br />
            <em>Still becoming.</em>
          </p>
          <small>No final form required.</small>
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Sparkles, Pause, CodeXml, Mail, FileText } from 'lucide-react';
import { navigation, profile } from '../data/profile';
import { useEffects } from '../hooks/useEffects';
import { Brand } from '../components/UI';
import { WebCompanion } from '../components/Companions';
export function SiteLayout() {
  const [menu, setMenu] = useState(false);
  const { effects, toggle } = useEffects();
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (hash) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (!first.current) main.current?.focus({ preventScroll: true });
    }
    first.current = false;
  }, [pathname, hash]);
  useEffect(() => {
    if (!menu) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        document.getElementById('mobile-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [menu]);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <Brand />
        <nav
          id="main-navigation"
          className={menu ? 'navigation is-open' : 'navigation'}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setMenu(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="header-resume"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            aria-label="View résumé PDF"
            title="View résumé PDF"
            onClick={() => setMenu(false)}
          >
            <FileText size={17} />
          </a>
          <button
            className="effects-toggle"
            onClick={toggle}
            aria-pressed={effects}
            aria-label={effects ? 'Turn decorative effects off' : 'Turn decorative effects on'}
            title={effects ? 'Effects on' : 'Effects off'}
          >
            {effects ? <Sparkles size={16} /> : <Pause size={16} />}
          </button>
          <Link className="header-contact" to="/contact" onClick={() => setMenu(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </Link>
          <button
            id="mobile-menu-toggle"
            className="menu-toggle"
            aria-expanded={menu}
            aria-controls="main-navigation"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <WebCompanion />
      </header>
      <main id="main-content" tabIndex={-1} ref={main}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <Brand />
          <p>
            Still building. Still learning.
            <br />
            <em>Still becoming.</em>
          </p>
          <Link to="/contact" className="footer-contact">
            Let’s make something.
            <ArrowUpRight size={25} strokeWidth={1} />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Swastika Sinha · Pune, India</span>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <CodeXml size={14} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={14} />
              Email
            </a>
            <Link to="/credits">Credits & sources</Link>
          </div>
          <span>
            AN EVER-EXPANDING WORK IN PROGRESS <i />
          </span>
        </div>
      </footer>
    </>
  );
}

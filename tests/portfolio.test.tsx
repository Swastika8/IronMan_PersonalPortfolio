import { describe, it, expect, vi } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { WorkshopBot } from '../src/components/Companions';
import { characterAssets } from '../src/data/assets';
import { ProjectVisual } from '../src/components/ProjectVisual';
import { projects } from '../src/data/projects';
const page = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
describe('portfolio source components (no browser or preview origin)', () => {
  it('falls back from a missing approved project screenshot to an honest schematic', () => {
    const project = {
      ...projects[0],
      media: [
        {
          src: '/assets/projects/orion/overview.webp',
          alt: 'Approved actual ORION screenshot',
          caption: 'Actual project screenshot.',
          approved: true,
        },
      ],
    };
    render(<ProjectVisual project={project} />);
    fireEvent.error(screen.getByRole('img', { name: 'Approved actual ORION screenshot' }));
    expect(screen.getByText('ILLUSTRATIVE SCHEMATIC')).toBeInTheDocument();
  });
  it('renders a useful identity and changes the selected orbit', async () => {
    const user = userEvent.setup();
    page();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('SWASTIKA SINHA.');
    await user.click(screen.getByRole('button', { name: 'Designer', exact: true }));
    expect(screen.getByRole('button', { name: 'Designer', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByText('Finding the shape, hierarchy, and feeling of an idea.'),
    ).toBeInTheDocument();
  });
  it('filters by category and search, and recovers from an empty result', async () => {
    const user = userEvent.setup();
    page('/work');
    expect(document.querySelectorAll('.project-card')).toHaveLength(4);
    await user.click(screen.getByRole('button', { name: 'Research', exact: true }));
    expect(document.querySelectorAll('.project-card')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Inflation Forecasting' })).toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'a query with no matching project');
    expect(screen.getByText('No signal on this frequency.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(document.querySelectorAll('.project-card')).toHaveLength(4);
  });
  it('opens a real case study with status and contribution boundaries', () => {
    page('/work/enola');
    expect(screen.getByRole('heading', { level: 1, name: 'Enola ETL' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How the pieces connect.' })).toBeInTheDocument();
    expect(screen.getByText(/does not claim sole authorship/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore the source/ })).toHaveAttribute(
      'href',
      'https://github.com/Swastika8/Enola-ETL',
    );
  });
  it('has a readable skills alternative with explicit levels', async () => {
    const user = userEvent.setup();
    page('/skills');
    await user.click(screen.getByRole('button', { name: 'Readable list' }));
    expect(document.querySelectorAll('.skills-readable-list>article')).toHaveLength(8);
    expect(screen.getByRole('heading', { name: 'Cloud & DevOps' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Interested in', exact: true }));
    expect(document.querySelector('.skills-readable-list')?.textContent).toContain('Terraform');
    expect(document.querySelector('.skills-readable-list')?.textContent).not.toContain(
      'bcrypt password hashing',
    );
  });
  it('changes the personal influence without invented character art', async () => {
    const user = userEvent.setup();
    page('/about');
    await user.click(screen.getByRole('button', { name: /Satoru Gojo/ }));
    expect(
      screen.getByRole('heading', { name: 'There is still time to become.' }),
    ).toBeInTheDocument();
    expect(screen.getByText('PERSONAL REFLECTION / ORIGINAL SYMBOLIC MOTIF')).toBeInTheDocument();
  });
  it('reveals both companion easter eggs through explicit controls', async () => {
    const user = userEvent.setup();
    page();
    await user.click(screen.getByRole('button', { name: 'Say hello to the workshop companion' }));
    expect(screen.getByText(/Curiosity levels: unreasonable./)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Reveal a friendly neighborhood message' }),
    );
    expect(screen.getByText(/With great curiosity comes/)).toBeInTheDocument();
  });
  it('discloses navigation and closes it after a route choice', async () => {
    const user = userEvent.setup();
    page();
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await user.click(
      within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', {
        name: 'Work',
        exact: true,
      }),
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ideas are a start.');
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
  it('persists the effects toggle and honors reduced motion', async () => {
    const user = userEvent.setup();
    const result = page();
    await user.click(screen.getByRole('button', { name: 'Turn decorative effects off' }));
    expect(localStorage.getItem('universe-effects')).toBe('off');
    expect(result.container.querySelector('.universe')).toHaveAttribute('data-effects', 'off');
    result.unmount();
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
      onchange: null,
    });
    localStorage.clear();
    page();
    expect(document.querySelector('.universe')).toHaveAttribute('data-effects', 'off');
  });
  it('copies the actual contact address and provides real contact links', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    page('/contact');
    await user.click(screen.getByRole('button', { name: 'Copy email address' }));
    expect(writeText).toHaveBeenCalledWith('swastika.sinha137@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent('Email copied.');
    expect(screen.getByRole('link', { name: /Open your email app/ })).toHaveAttribute(
      'href',
      'mailto:swastika.sinha137@gmail.com',
    );
  });
  it('reports clipboard failure honestly', async () => {
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('Not available')) },
    });
    page('/contact');
    await user.click(screen.getByRole('button', { name: 'Copy email address' }));
    expect(screen.getByRole('status')).toHaveTextContent('Copy is unavailable here.');
    expect(screen.getByRole('status')).not.toHaveTextContent('Email copied.');
  });
  it('uses the original résumé PDF for viewing, embedding, and downloading', () => {
    const result = page('/resume');
    const pdf = '/assets/resume/swastika-sinha-resume.pdf';
    expect(screen.getByRole('link', { name: 'Open résumé PDF' })).toHaveAttribute('href', pdf);
    expect(screen.getByRole('link', { name: 'View résumé PDF' })).toHaveAttribute('href', pdf);
    expect(screen.getByRole('link', { name: 'Download résumé' })).toHaveAttribute(
      'download',
      'Swastika-Sinha-Resume.pdf',
    );
    expect(result.container.querySelector('object[type="application/pdf"]')).toHaveAttribute(
      'data',
      pdf,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('My résumé.');
  });
  it('falls back if a future approved character asset is missing', () => {
    characterAssets['iron-man'].approved = true;
    const result = render(<WorkshopBot />);
    const image = result.container.querySelector('img');
    expect(image).not.toBeNull();
    fireEvent.error(image!);
    expect(
      screen.getByRole('img', { name: 'Original red-and-gold workshop robot companion' }),
    ).toBeInTheDocument();
    characterAssets['iron-man'].approved = false;
  });
  it('handles unknown routes and unknown project slugs', () => {
    const result = page('/work/does-not-exist');
    expect(screen.getByRole('heading', { name: /This orbit/ })).toBeInTheDocument();
    result.unmount();
    page('/unmapped');
    expect(screen.getByRole('link', { name: 'Back to the beginning' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});

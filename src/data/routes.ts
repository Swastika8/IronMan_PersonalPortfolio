import { projects } from './projects';
import { writingEntries } from './writing';
export const routeMetadata = [
  {
    path: '/',
    title: 'Swastika Sinha',
    description:
      'I was never just one thing. Software engineering, design, stories, and the things that made me.',
  },
  {
    path: '/about',
    title: 'About Swastika',
    description:
      'The person behind the code. Engineering, creativity, Marvel, anime, and curiosity.',
  },
  {
    path: '/work',
    title: 'Work',
    description:
      'Engineering projects, prototypes, concepts, research, and the decisions behind them.',
  },
  {
    path: '/experience',
    title: 'Journey & Experience',
    description:
      'Education, confirmed internship details, design work, and where the learning is headed.',
  },
  {
    path: '/skills',
    title: 'Engineering Map',
    description: 'Tools I have built with, concepts I have practiced, and what I am learning next.',
  },
  {
    path: '/creative',
    title: 'Creative Work',
    description:
      'Visual design, editorial work, branding concepts, and another side of the engineer.',
  },
  {
    path: '/writing',
    title: 'Writing & Research',
    description: 'Portfolio reflections, research drafts, and ideas beyond a code editor.',
  },
  {
    path: '/contact',
    title: 'Contact',
    description: 'A good conversation is a good place to start. Get in touch with Swastika Sinha.',
  },
  {
    path: '/resume',
    title: 'Portfolio Résumé',
    description: 'A concise, printable résumé drawn from confirmed portfolio details.',
  },
  {
    path: '/credits',
    title: 'Credits & Sources',
    description:
      'Original visuals, fandom references, project evidence, drafts, and media credits.',
  },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, title: p.title, description: p.summary })),
  ...writingEntries.map((w) => ({
    path: `/writing/${w.slug}`,
    title: w.title,
    description: w.excerpt,
  })),
];

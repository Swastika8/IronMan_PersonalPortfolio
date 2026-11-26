export type Category =
  | 'Featured'
  | 'Full Stack'
  | 'Backend'
  | 'Cloud / DevOps'
  | 'Data / AI'
  | 'Frontend / Interactive'
  | 'Research'
  | 'Creative'
  | 'Coursework / Experiments';
export type ProjectStatus =
  | 'Prototype'
  | 'In progress'
  | 'Concept'
  | 'Coursework'
  | 'Research draft'
  | 'Public project'
  | 'Public summary';
export type VisualKind =
  | 'orbit'
  | 'pipeline'
  | 'ledger'
  | 'campus'
  | 'planner'
  | 'offline'
  | 'shield'
  | 'portal'
  | 'cloud'
  | 'graph'
  | 'research'
  | 'brand';
export interface Project {
  media?: { src: string; alt: string; caption: string; approved: boolean }[];
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  categories: Category[];
  status: ProjectStatus;
  featured: boolean;
  accent: string;
  visual: VisualKind;
  stack: string[];
  problem: string;
  approach: string;
  architecture: string[];
  features: string[];
  contribution: string;
  challenge: string;
  lessons: string;
  limitations: string;
  repo?: string;
  demo?: string;
  evidence: string[];
}
export type SkillLevel = 'Built with' | 'Practiced' | 'Currently learning' | 'Interested in';
export interface SkillGroup {
  name: string;
  icon: string;
  description: string;
  skills: { name: string; level: SkillLevel; evidence?: string }[];
}
export interface Influence {
  id: string;
  name: string;
  world: string;
  theme: string;
  statement: string;
  accent: string;
  symbol: 'core' | 'web' | 'sun' | 'leaf' | 'spark' | 'infinity';
}

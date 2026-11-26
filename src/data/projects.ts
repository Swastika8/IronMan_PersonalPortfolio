import type { Category, Project } from '../types/content';
export const categories: Category[] = [
  'Featured',
  'Full Stack',
  'Backend',
  'Cloud / DevOps',
  'Data / AI',
  'Frontend / Interactive',
  'Research',
  'Creative',
  'Coursework / Experiments',
];
const contributionNote =
  'The linked public repository is the implementation evidence. My individual contribution breakdown is still being documented; this case study does not claim sole authorship.';
export const projects: Project[] = [
  {
    slug: 'orion',
    title: 'ORION',
    tagline: 'A different kind of perspective.',
    summary:
      'An orbital intelligence prototype, bringing a Three.js Earth, orbital data, and a React mission console into one project.',
    categories: ['Featured', 'Full Stack', 'Backend', 'Frontend / Interactive'],
    status: 'Prototype',
    featured: true,
    accent: '#93bfcd',
    visual: 'orbit',
    stack: ['React', 'TypeScript', 'Three.js', 'Vite', 'Python', 'FastAPI', 'SGP4'],
    problem:
      'Orbital information is difficult to understand as a list of numbers. The project explores how an interactive spatial interface can make that information easier to investigate.',
    approach:
      'Separate the immersive Three.js landing, React mission dashboard, and Python API into a monorepo. Build the visual entry point while developing the wider orbital-analysis prototype.',
    architecture: [
      'Three.js / GLSL scene',
      'React mission console',
      'FastAPI endpoints',
      'SGP4 experiments',
    ],
    features: [
      '3D Earth and instanced orbital debris field',
      'Click-to-zoom transition into the dashboard',
      'Separate frontend and backend project structure',
      'Orbital mechanics and analysis experiments',
    ],
    contribution: contributionNote,
    challenge:
      'Rendering many debris objects is a different problem from drawing a few independent meshes. The repository uses an instanced debris field as part of its scene design.',
    lessons:
      'An engineering focus on scene performance, clear application boundaries, and distinguishing a compelling visualization from scientifically validated analysis.',
    limitations:
      'A development prototype. No NASA affiliation, validated collision prediction, operational risk accuracy, or production deployment is claimed.',
    repo: 'https://github.com/Swastika8/ORION',
    evidence: ['https://github.com/Swastika8/ORION/blob/main/README.md'],
  },
  {
    slug: 'enola',
    title: 'Enola ETL',
    tagline: 'From scattered cells to structure.',
    summary:
      'A Python tool for moving Excel data into a database, with previews, schema checks, and a guided import workflow.',
    categories: ['Featured', 'Data / AI', 'Backend'],
    status: 'Public project',
    featured: true,
    accent: '#9bb69b',
    visual: 'pipeline',
    stack: ['Python', 'Streamlit', 'pandas', 'SQLAlchemy'],
    problem:
      'Spreadsheet data and database schemas do not always agree. A migration needs a way to inspect the source, understand the destination, and handle mismatches deliberately.',
    approach:
      'Use a Streamlit interface for uploads and previews, pandas for tabular handling, and SQLAlchemy for database connectivity and schema inspection.',
    architecture: [
      'Excel upload',
      'pandas preview',
      'Schema inspection',
      'Optional column creation',
      'Database import',
    ],
    features: [
      'Upload and preview .xlsx data',
      'Inspect destination table schemas',
      'Optionally add missing columns',
      'Import through pandas to_sql',
      'SQLite, PostgreSQL, and MySQL connection options',
    ],
    contribution: contributionNote,
    challenge:
      'A successful connection does not mean the incoming columns fit the destination table. The application makes schema compatibility part of the import workflow.',
    lessons:
      'An engineering focus on data shape, explicit schema changes, and repeatable boundaries between files and structured storage.',
    limitations:
      'The public application is documented here. Employer data, migration logs, row counts, and unverified internal reporting features are excluded.',
    repo: 'https://github.com/Swastika8/Enola-ETL',
    evidence: ['https://github.com/Swastika8/Enola-ETL/blob/main/app.py'],
  },
  {
    slug: 'campus-genome',
    title: 'Campus Genome',
    tagline: 'A campus has a collective memory.',
    summary:
      'A student-powered knowledge platform with schematic campus navigation, academic guides, and moderated contributions.',
    categories: ['Featured', 'Full Stack', 'Frontend / Interactive'],
    status: 'Public project',
    featured: true,
    accent: '#c2b09a',
    visual: 'campus',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'bcrypt'],
    problem:
      'Useful campus knowledge is often fragmented across people, documents, and conversations.',
    approach:
      'Connect a searchable React experience and schematic campus map to an Express REST API and PostgreSQL, with authentication and contribution moderation.',
    architecture: [
      'React + Vite',
      'Protected routes',
      'Express REST API',
      'PostgreSQL',
      'Moderation workflow',
    ],
    features: [
      'Schematic campus navigation',
      'Academic and career information',
      'Role-based authentication',
      'Unified search',
      'Student contribution and moderation flows',
    ],
    contribution: contributionNote,
    challenge:
      'A shared knowledge platform needs more than content entry. Access, review state, and information organization must also have a place in the application model.',
    lessons:
      'An engineering focus on information architecture, access control, and how design affects discoverability.',
    limitations:
      'Features are described from public source. Current backend availability and the completeness of live content are not guaranteed.',
    repo: 'https://github.com/Swastika8/SEML_CampusGenome',
    evidence: ['https://github.com/Swastika8/SEML_CampusGenome/blob/main/README.md'],
  },
  {
    slug: 'loan-management',
    title: 'Loan Management System',
    tagline: 'Follow the relationships.',
    summary:
      'A role-based application exploring customer, loan, collateral, EMI, payment, and reporting workflows.',
    categories: ['Featured', 'Full Stack', 'Backend'],
    status: 'Prototype',
    featured: true,
    accent: '#db9d78',
    visual: 'ledger',
    stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'JWT'],
    problem:
      'Loan workflows involve connected records, calculations, and different access needs. Those relationships need a clear data model and interface.',
    approach:
      'Use a typed React frontend with protected routes and an Express API, with Prisma modeling the PostgreSQL data layer.',
    architecture: [
      'React interface',
      'Permission checks',
      'Express API',
      'Prisma models',
      'PostgreSQL',
    ],
    features: [
      'Customer and loan records',
      'Collateral and EMI models',
      'Payment and transaction workflows',
      'Roles, permissions, and audit models',
      'Data presentation with Recharts',
    ],
    contribution: contributionNote,
    challenge:
      'Keeping related financial records understandable requires deliberate relationships and authorization boundaries, beyond a set of independent forms.',
    lessons:
      'An engineering focus on relational modeling, typed application boundaries, auditability, and interface clarity.',
    limitations:
      'A portfolio application. No operational banking, regulatory compliance, real customer data, or production usage is claimed.',
    repo: 'https://github.com/Swastika8/Banking-Portal',
    evidence: [
      'https://github.com/Swastika8/Banking-Portal/blob/main/backend/prisma/schema.prisma',
      'https://github.com/Swastika8/Banking-Portal/blob/main/backend/package.json',
    ],
  },
  {
    slug: 'lifepilot',
    title: 'LifePilot',
    tagline: 'Make room for the day that actually happens.',
    summary:
      'A productivity-agent project exploring tasks, priorities, scheduling, and possible approval-based AI workflows.',
    categories: ['Full Stack', 'Data / AI'],
    status: 'In progress',
    featured: false,
    accent: '#b7b0d5',
    visual: 'planner',
    stack: ['Implementation under review'],
    problem:
      'A useful plan has to account for changing priorities and the gap between an ideal schedule and an actual day.',
    approach:
      'The vault outlines task management, scheduling, priority scoring, and conflict detection. Agent and natural-language features belong to the planned scope until verified in working code.',
    architecture: [
      'Task inputs',
      'Scheduling concept',
      'Priority model',
      'Human approval boundary',
    ],
    features: [
      'Public repository available',
      'Task and scheduling focus',
      'Agent features tracked separately from implemented scope',
    ],
    contribution:
      'Project planning and implementation details are being reconciled with the public repository.',
    challenge:
      'The key design question is how to suggest useful changes without silently taking control of a person’s schedule.',
    lessons:
      'A design focus on explicit approval, recoverable actions, and separating deterministic scheduling from language-model suggestions.',
    limitations:
      'In progress. This page does not imply that autonomous scheduling, natural-language control, or missed-task recovery are working features.',
    repo: 'https://github.com/Swastika8/LifePilot',
    evidence: ['https://github.com/Swastika8/LifePilot'],
  },
  {
    slug: 'freshcart-vendor',
    title: 'FreshCart Vendor',
    tagline: 'Useful, even without a connection.',
    summary:
      'An offline-first vendor/customer application concept exploring local persistence, roles, and multiple languages.',
    categories: ['Frontend / Interactive', 'Full Stack'],
    status: 'Concept',
    featured: false,
    accent: '#aebc86',
    visual: 'offline',
    stack: ['Proposed: React Native', 'Expo', 'SQLite', 'Zustand'],
    problem:
      'A connection should not be the only thing standing between a small vendor and a usable workflow.',
    approach:
      'Explore local-first storage, vendor/customer roles, and localized interfaces. Implementation and synchronization behavior still need supporting evidence.',
    architecture: [
      'Local interface',
      'On-device data concept',
      'Role model',
      'Future sync boundary',
    ],
    features: [
      'Offline-first product direction',
      'Vendor and customer role concepts',
      'Localization exploration',
    ],
    contribution:
      'Concept recorded in the portfolio vault; exact implementation and individual deliverables are pending verification.',
    challenge:
      'Offline-first design needs an explicit policy for local changes, synchronization, and conflicts.',
    lessons:
      'A proposed engineering investigation into persistence and the boundary between offline use and synchronized state.',
    limitations:
      'Concept / implementation unverified. No working offline sync or deployed app is claimed.',
    evidence: [],
  },
  {
    slug: 'cloud-labs',
    title: 'Cloud & Infrastructure Lab',
    tagline: 'Understand where the software lives.',
    summary: 'A study collection around networking, hosting, storage, and infrastructure as code.',
    categories: ['Cloud / DevOps', 'Coursework / Experiments'],
    status: 'Coursework',
    featured: false,
    accent: '#8eb3c3',
    visual: 'cloud',
    stack: ['Study topics: AWS EC2', 'S3', 'IAM', 'VPC', 'Terraform'],
    problem:
      'Building an application also raises questions about where it runs, how it is reached, and what it is allowed to access.',
    approach:
      'The vault outlines EC2 and S3 hosting, VPC and IAM labs, multiple websites on one VM, and a Terraform exercise. Completion evidence is still being assembled.',
    architecture: ['Network boundary', 'Compute host', 'Storage boundary', 'Access policy'],
    features: [
      'Networking and access-control study topics',
      'Static hosting and storage exercises outlined',
      'Infrastructure-as-code learning direction',
    ],
    contribution:
      'Learning collection from the vault. Specific completed exercises will be added with sanitized evidence.',
    challenge:
      'A working server and a carefully scoped access policy are different learning outcomes. Each needs evidence.',
    lessons:
      'Study goals include least privilege, network boundaries, repeatable infrastructure, and deployment reasoning.',
    limitations:
      'Coursework collection with completion details pending. These tools are not presented as mastered or independently operated production infrastructure.',
    evidence: [],
  },
  {
    slug: 'algorithms',
    title: 'Algorithms, in Practice',
    tagline: 'The reasoning beneath the interface.',
    summary:
      'C++ Design and Analysis of Algorithms coursework, from sorting and graphs to optimization.',
    categories: ['Coursework / Experiments'],
    status: 'Coursework',
    featured: false,
    accent: '#c2ad78',
    visual: 'graph',
    stack: ['C++', 'Algorithms', 'Complexity analysis'],
    problem:
      'A solution is more useful when its behavior and cost can be explained, not just its output.',
    approach:
      'Explore algorithms through laboratory problem statements, implementations, and expected outputs.',
    architecture: ['Problem statement', 'Algorithm', 'C++ implementation', 'Expected output'],
    features: [
      'Sorting and searching studies',
      'Graph and optimization topics',
      'Documented laboratory exercises',
    ],
    contribution:
      'Public coursework repository. The exercise context is preserved; this is academic work, not a production library.',
    challenge:
      'Choosing a strategy means understanding constraints, complexity, and failure cases.',
    lessons: 'A focus on explaining why a solution works and what happens as the input grows.',
    limitations: 'Academic exercises. No contest ranking or problem-count metric is claimed.',
    repo: 'https://github.com/Swastika8/Design-Analysis-and-Algorithm_124B1F055',
    evidence: ['https://github.com/Swastika8/Design-Analysis-and-Algorithm_124B1F055'],
  },
  {
    slug: 'inflation-forecasting',
    title: 'Inflation Forecasting',
    tagline: 'Ask a better question of the data.',
    summary:
      'An academic research draft exploring forecasting, model evaluation, and the limits of prediction.',
    categories: ['Research', 'Data / AI'],
    status: 'Research draft',
    featured: false,
    accent: '#a8b7b0',
    visual: 'research',
    stack: ['Research methods under review'],
    problem:
      'Forecasting needs more than a convincing chart: data provenance, baselines, evaluation, and uncertainty matter.',
    approach:
      'Document the forecasting problem and experimental direction while keeping dataset, method, and result claims tied to evidence.',
    architecture: ['Data provenance', 'Modeling question', 'Evaluation design', 'Limitations'],
    features: [
      'Public research repository',
      'Academic report / draft context',
      'Methods and findings pending verification',
    ],
    contribution:
      'Research work recorded in the vault; authorship order, exact methods, and individual contribution need confirmation.',
    challenge:
      'Avoiding data leakage and separating in-sample fit from useful forecasting are essential questions for this work.',
    lessons:
      'Research questions include baseline comparison, temporal validation, and how to describe uncertainty.',
    limitations:
      'Research draft. No peer review, publication acceptance, benchmark result, or accuracy metric is claimed.',
    repo: 'https://github.com/Swastika8/Transformer-Based_Inflation_Forecasting-',
    evidence: ['https://github.com/Swastika8/Transformer-Based_Inflation_Forecasting-'],
  },
  {
    slug: 'centaura',
    title: 'CENTAURA',
    tagline: 'An idea you could wear.',
    summary:
      'A fragrance-brand concept around refillable bracelets and AuraPods, with a visual identity and campaign direction.',
    categories: ['Creative'],
    status: 'Concept',
    featured: false,
    accent: '#d3b49d',
    visual: 'brand',
    stack: ['Brand concept', 'Visual identity', 'Editorial direction'],
    problem:
      'Explore a fragrance experience that connects a wearable object, refillable format, and coherent brand story.',
    approach:
      'The vault describes CENTAURA as a branding concept spanning a logo, brochure, packaging, and campaign.',
    architecture: ['Brand idea', 'Wearable concept', 'Visual identity', 'Campaign direction'],
    features: [
      'Refillable fragrance bracelet concept',
      'AuraPod product idea',
      'Brand and editorial exploration',
    ],
    contribution:
      'Concept details come from the vault. Final artifacts, team credits, and exact contribution are still being collected.',
    challenge: 'Making a product idea and its visual language tell the same story.',
    lessons: 'A creative investigation into coherence across product, identity, and communication.',
    limitations:
      'Concept. The visual shown in this portfolio is an original typographic treatment, not a photograph or the final submitted design.',
    evidence: [],
  },
];

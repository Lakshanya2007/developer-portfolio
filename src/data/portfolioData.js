export const SITE_META = {
  brandName: 'LAKSHANYA',
  role: 'B.Tech Computer Science and Engineering Student',
  githubUrl: 'https://github.com/Lakshanya2007',
  githubHandle: 'Lakshanya2007',
  // EDIT: add your real email (e.g. 'name@example.com'). While empty, a placeholder is shown.
  email: 'sharmilbalakand@gmil.com',
   // EDIT: add your LinkedIn URL (e.g. 'https://www.linkedin.com/in/your-handle').
  linkedinUrl: 'https://www.linkedin.com/in/lakshanya-balakandan-455a3b425/',
  // EDIT: after placing a PDF in /public (e.g. '/Lakshanya-Resume.pdf'), set it here.
  // While empty, no download link is rendered, so nothing can break.
  resumeUrl: '',
};

export const TOP_NAV_LINKS = [
  { id: 'workspace', label: 'Home', href: '#workspace' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const DOCK_ITEMS = [
  { id: 'about', label: 'About', href: '#about', icon: 'User' },
  { id: 'projects', label: 'Projects', href: '#projects', icon: 'FolderGit2' },
  { id: 'toolkit', label: 'Toolkit', href: '#toolkit', icon: 'Terminal' },
  { id: 'journal', label: 'Journal', href: '#journal', icon: 'BookOpen' },
  { id: 'contact', label: 'Contact', href: '#contact', icon: 'Mail' },
];

export const HERO_INTRO = {
  eyebrow: 'SOFTWARE DEVELOPMENT PORTFOLIO',
  headlineLead: 'Computer Science student building',
  headlineEmphasis: 'practical software',
  headlineTrail: 'and thoughtful interfaces.',
  summary:
    'Focused on software development, frontend engineering, and strengthening core engineering fundamentals through hands-on system design and project implementation.',
  metadata: [
    { label: 'DISCIPLINE', value: 'B.Tech / CSE' },
    { label: 'FOCUS', value: 'Software & Frontend' },
    { label: 'MODE', value: 'Learning by Building' },
  ],
};

export const PROFILE_DATA = {
  fileName: 'Profile',
  indexLabel: '01 · Identity',
  name: 'LAKSHANYA',
  subtitle: 'B.Tech CSE · SRM Institute',
  tagline:
  'Computer Science undergraduate interested in software development, frontend engineering, and building practical digital solutions.',

bio:
  'Focused on developing a strong foundation in computer science while exploring modern technologies, software architecture, and application development. I enjoy learning new concepts, applying them through hands-on projects, and continuously expanding the scope of what I can build.',

tags: [
  'Software Development',
  'Frontend Engineering',
  'Application Development'
],
  githubUrl: 'https://github.com/Lakshanya2007',
  githubLabel: 'github.com/Lakshanya2007',
};

export const CURRENT_LOG_ENTRIES = [
  {
    id: 'full-stack',
    code: 'LOG.01',
    area: 'APPLICATION STACK',
    title: 'Learning full-stack development',
    note: 'Connecting structured frontend interfaces with backend routes, data modeling, and persistent storage.',
    status: 'ACTIVE',
  },
  {
    id: 'problem-solving',
    code: 'LOG.02',
    area: 'CORE CS',
    title: 'Strengthening programming and problem-solving skills',
    note: 'Practicing algorithmic reasoning, state management, and clean modular decomposition in Python and JavaScript.',
    status: 'ONGOING',
  },
  {
    id: 'swe-concepts',
    code: 'LOG.03',
    area: 'ENGINEERING',
    title: 'Exploring software engineering concepts',
    note: 'Studying validation boundaries, role-based access logic, state transitions, and maintainable architecture.',
    status: 'ACTIVE',
  },
  {
    id: 'practical-projects',
    code: 'LOG.04',
    area: 'WORKSHOP',
    title: 'Building practical projects',
    note: 'Developing focused prototypes and simulations to test ideas end-to-end rather than stopping at isolated exercises.',
    status: 'IN PROGRESS',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'smartwheel',
    index: '01',
    title: 'SmartWheel',
    scopeBadge: 'MVP / Sample Data Demo',
    stack: ['Python', 'Flask', 'SQLite'],
    shortDescription:
      'Accessibility-focused mobility platform designed around barrier tracking and structured incident reporting.',
    details:
      'Implemented as an MVP/demo using sample data rather than a live transport integration. Includes incident reporting, admin verification, status updates, and reporting workflows.',
    capabilities: [
      'Incident reporting workflow',
      'Admin verification queue',
      'Status updates and reporting',
    ],
  },
  {
    id: 'recruitment-portal-simulator',
    index: '02',
    title: 'Recruitment Portal Simulator',
    scopeBadge: 'Simulated Internship Project',
    stack: ['Python', 'Flask', 'SQLite'],
    shortDescription:
      'Recruitment workflow simulation modeling multi-stage hiring operations and permission boundaries.',
    details:
      'Built as a simulated internship project rather than a deployed commercial recruitment platform. Focuses on candidate workflow design, explicit status transitions, role permissions, and input validation.',
    capabilities: [
      'Candidate workflow design',
      'Controlled status transitions',
      'Role permissions and validation',
    ],
  },
  {
    id: 'bank-transaction-analyzer',
    index: '03',
    title: 'Bank Transaction Analyzer',
    scopeBadge: 'Client-Server System',
    stack: ['Python', 'Socket Programming', 'SymPy'],
    shortDescription:
      'Client-server transaction analysis system processing structured financial records over sockets.',
    details:
      'Coordinates communication between client and server nodes using a finite-state workflow to evaluate transactions and classify outcomes into explicit ANALYZED and REJECTED states.',
    capabilities: [
      'Client-server socket communication',
      'Symbolic / rule evaluation with SymPy',
      'Finite-state ANALYZED and REJECTED flow',
    ],
  },
];

/* ==========================================================================
   Section index (drives navigation observer + section headers)
   ========================================================================== */
export const SECTION_IDS = [
  'workspace',
  'about',
  'projects',
  'toolkit',
  'journal',
  'contact',
];

/* ==========================================================================
   Extended project case studies (Projects section)
   `repoUrl` / `liveUrl` are intentionally empty: nothing is rendered until
   you add a real link. Visuals are illustrative, not screenshots.
   ========================================================================== */
export const PROJECT_CASES = {
  smartwheel: {
    code: 'CASE 01',
    accent: 'violet',
    visual: 'smartwheel',
    status: 'MVP · sample data',
    type: 'Web application',
    kicker: 'Accessibility · Mobility',
    summary:
      'A mobility platform built around one question: where are the barriers, and what happened to each report? Incidents are logged in a structured form, checked by an admin and tracked through status updates.',
    implemented: [
      'Incident reporting',
      'Admin verification',
      'Status updates',
      'Reporting workflows',
      'Accessibility-focused monitoring',
    ],
    workflow: [
      { label: 'Report', text: 'A barrier or incident is logged through a structured report.' },
      { label: 'Verify', text: 'An admin reviews the report before it is treated as confirmed.' },
      { label: 'Update', text: 'The report status is updated as the issue moves along.' },
      { label: 'Monitor', text: 'Reports are tracked for accessibility-focused monitoring.' },
    ],
    scope:
      'MVP / demo that runs on sample data. It is not integrated with a live transport system.',
    repoUrl: '',
    liveUrl: '',
    visualCaption:
      'Illustrative dashboard and reporting flow, drawn for this portfolio. Not a screenshot.',
  },
  'recruitment-portal-simulator': {
    code: 'CASE 02',
    accent: 'burgundy',
    visual: 'recruitment',
    status: 'Simulated internship project',
    type: 'Workflow simulation',
    kicker: 'Workflow · Permissions',
    summary:
      'A recruitment workflow modelled as explicit candidate states. The interesting part is not the forms, but deciding which status can follow which, and who is allowed to move it.',
    implemented: [
      'Candidate workflow design',
      'Status transitions',
      'Role permissions',
      'Input validation',
      'Recruitment workflow logic',
    ],
    workflow: [
      { label: 'Validate', text: 'Input is checked before any record is created or changed.' },
      { label: 'Apply', text: 'A candidate application enters a defined starting state.' },
      { label: 'Transition', text: 'Status changes only along transitions the workflow allows.' },
      { label: 'Authorize', text: 'Role permissions decide who can perform each operation.' },
    ],
    scope:
      'A simulated internship project. It is not a deployed commercial recruitment platform.',
    repoUrl: '',
    liveUrl: '',
    visualCaption:
      'Illustrative state diagram. State and role names are representative, not a transcript of the code.',
  },
  'bank-transaction-analyzer': {
    code: 'CASE 03',
    accent: 'mixed',
    visual: 'bank',
    status: 'Client-server system',
    type: 'Networked application',
    kicker: 'Sockets · Symbolic rules',
    summary:
      'A client sends structured financial records to a server over sockets. The server evaluates each one with SymPy and a finite-state workflow, and every transaction ends as ANALYZED or REJECTED.',
    implemented: [
      'Client-server socket communication',
      'Symbolic / rule evaluation with SymPy',
      'Finite-state workflow',
      'ANALYZED and REJECTED outcomes',
    ],
    workflow: [
      { label: 'Send', text: 'The client sends structured transaction records.' },
      { label: 'Receive', text: 'The server accepts them over a socket connection.' },
      { label: 'Evaluate', text: 'Rules are evaluated symbolically with SymPy.' },
      { label: 'Classify', text: 'The workflow ends in an ANALYZED or REJECTED outcome.' },
    ],
    scope:
      'A learning-focused system for structured records. It does not connect to real banking services.',
    repoUrl: '',
    liveUrl: '',
    visualCaption:
      'Illustrative architecture and state diagram, drawn for this portfolio. Not a screenshot.',
  },
};

/* ==========================================================================
   hat have to work.',
  intro:
    'I am a B.Tech CoAbout
   ========================================================================== */
export const ABOUT_DATA = {
  index: '01',
  title: 'About',
  eyebrow: 'ABOUT // BACKGROUND',
  headlineLead: 'Learning software engineering by',
  headlineEmphasis: 'building things',
  headlineTrail: 'Computer Science and Engineering student at SRM Institute. I like software that is structured, readable and honest about what it does, and I learn fastest when a concept has to survive inside a real project.',
  profileGrid: [
    { label: 'INSTITUTION', value: 'SRM Institute' },
    { label: 'PROGRAMME', value: 'B.Tech, Computer Science and Engineering' },
    { label: 'INTERESTS', value: 'Software development, frontend and full-stack' },
    { label: 'CORE', value: 'Programming and problem-solving' },
    { label: 'LEARNING MODE', value: 'Practical projects' },
    { label: 'LOOKING FOR', value: 'Software development internships' },
  ],
 
  focusMap: [
    { label: 'Fundamentals', items: ['Java', 'Python', 'C'], note: 'Programming and problem-solving' },
    { label: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'React'], note: 'Frontend development' },
    { label: 'Backend', items: ['Flask', 'SQLite'], note: 'Full-stack projects' },
  ],
};

/* ==========================================================================
   Toolkit  (no proficiency ratings by design)
   `usedIn` only lists places where the tool is actually used.
   ========================================================================== */
export const TOOLKIT_DATA = {
  index: '03',
  title: 'Toolkit',
  eyebrow: 'TOOLKIT // TECHNICAL INDEX',
  intro: 'The languages, frameworks and tools I work with, grouped by what they are used for.',
  groups: [
    {
      id: 'PRG',
      title: 'Programming',
      accent: 'violet',
      items: [
        { name: 'Java' },
        { name: 'Python', usedIn: ['SmartWheel', 'Recruitment Portal Simulator', 'Bank Transaction Analyzer'] },
        { name: 'C' },
        { name: 'JavaScript', usedIn: ['This portfolio'] },
      ],
    },
    {
      id: 'FRT',
      title: 'Frontend',
      accent: 'burgundy',
      items: [
        { name: 'HTML', usedIn: ['This portfolio'] },
        { name: 'CSS', usedIn: ['This portfolio'] },
        { name: 'React', usedIn: ['This portfolio'] },
      ],
    },
    {
      id: 'BKD',
      title: 'Backend and Data',
      accent: 'violet',
      items: [
        { name: 'Flask', usedIn: ['SmartWheel', 'Recruitment Portal Simulator'] },
        { name: 'SQLite', usedIn: ['SmartWheel', 'Recruitment Portal Simulator'] },
      ],
    },
    {
      id: 'TLS',
      title: 'Tools',
      accent: 'burgundy',
      items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }],
    },
  ],
};

/* ==========================================================================
   Journal  (EDITABLE SAMPLE CONTENT)
   These are general technical notes, not dated personal records.
   Replace the text with your own entries at any time.
   ========================================================================== */
export const JOURNAL_DATA = {
  index: '04',
  title: 'Journal',
  eyebrow: 'JOURNAL // TECHNICAL NOTEBOOK',
  intro:
    'Short technical notes on what I am learning and building. Sample entries: edit them in src/data/portfolioData.js.',
  entries: [
    {
      id: 'full-stack-connection',
      code: 'N.01',
      category: 'Full-Stack',
      title: 'Where the frontend meets the backend',
      preview: 'A full-stack app is mostly agreements: routes, data shapes and what happens on failure.',
      body: [
        'The first thing full-stack work makes clear is that the interface and the server are two halves of one contract. A form is only as good as the route that receives it and the table that stores it.',
        'Writing the data model before the screens keeps the pages honest: every field on screen has to exist somewhere, and every stored value has to have a reason to be there.',
      ],
    },
    {
      id: 'problem-solving-habits',
      code: 'N.02',
      category: 'Problem Solving',
      title: 'Break it down before writing code',
      preview: 'Naming inputs, outputs and edge cases first makes the code almost write itself.',
      body: [
        'A problem that feels large usually becomes small once the input, the expected output and the awkward cases are written down in plain language.',
        'Decomposing into small functions with one job each also makes mistakes easier to find, because each piece can be checked on its own.',
      ],
    },
    {
      id: 'state-machines',
      code: 'N.03',
      category: 'Engineering Concepts',
      title: 'Why explicit states beat flags',
      preview: 'A finite set of states and allowed transitions replaces a tangle of booleans.',
      body: [
        'When a record can be in only one of a known set of states, and only certain moves are allowed, impossible combinations simply cannot be represented.',
        'The same idea appears in workflows like candidate applications and transaction analysis: list the states, list the transitions, and reject everything else.',
      ],
    },
    {
      id: 'project-practice',
      code: 'N.04',
      category: 'Project Development',
      title: 'Scoping a project so it can be finished',
      preview: 'Deciding what a project will not do is part of building it well.',
      body: [
        'A focused MVP that works end to end is more useful than a broad plan that stalls. Writing the limits down early keeps the scope honest.',
        'It also makes the project easier to describe accurately: what is implemented, what runs on sample data, and what is out of scope.',
      ],
    },
    {
      id: 'sockets-experiment',
      code: 'N.05',
      category: 'Technical Experiments',
      title: 'Thinking in messages, not function calls',
      preview: 'Socket programming turns a call into a message that can be malformed, late or missing.',
      body: [
        'Over a socket, the receiver cannot assume a well-formed request. Structure and validation matter before any real work starts.',
        'Agreeing on a message format between client and server is the same discipline as designing an API: be explicit, then check what arrives.',
      ],
    },
    {
      id: 'honest-reflection',
      code: 'N.06',
      category: 'Reflections',
      title: 'Describing projects accurately',
      preview: 'A simulation or a demo is still worth showing, as long as it is labelled as one.',
      body: [
        'Some of my projects are MVPs, simulations or demos on sample data. Saying so plainly is better than overstating them, and it keeps the focus on what each one taught.',
        'Clear scope notes also make a project easier to extend later, because the gaps are already written down.',
      ],
    },
  ],
};

/* ==========================================================================
   Contact
   ========================================================================== */
export const CONTACT_DATA = {
  index: '05',
  title: 'Contact',
  eyebrow: 'CONTACT // AVAILABLE FOR INTERNSHIPS',
  heading: 'OPEN TO OPPORTUNITIES',
  text: 'Interested in software development internships, meaningful collaborations and opportunities to learn, contribute and build useful products.',
};

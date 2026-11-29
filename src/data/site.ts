// Facts shown on the home page. Every value here comes from your résumés or
// from what you confirmed. Optional fields render only when they are set.

export const profile = {
  name: 'Ahad Rahman',
  hero: 'I build software and machine-learning systems, and I test them until the numbers hold.',
  identity: [
    'Electrical and Computer Engineering, Rice University ’30',
    'Incoming Amazon intern, Summer 2027',
    'Gates Scholar',
    'Amazon Future Engineer Scholar',
  ],
  location: 'Houston, TX',
  email: 'aar15@rice.edu',
  linkedin: 'https://www.linkedin.com/in/ahad-rahman-rice',
  github: 'https://github.com/ahadatapple' as string | null,
  resume: '/resume.pdf',
  resumeEE: '/resume-ee.pdf',
};

// The four facts a recruiter looks for first, shown under the name.
export const glance: { label: string; value: string; detail: string }[] = [
  { label: 'Studying', value: 'ECE at Rice University', detail: 'B.S. expected May 2030' },
  { label: 'Next', value: 'Amazon', detail: 'Incoming intern, Summer 2027' },
  { label: 'Now', value: 'Alfred · Yamagami Lab', detail: 'Backend co-founder · undergraduate researcher' },
  { label: 'Core skills', value: 'Python, TypeScript, SQL', detail: 'ML for time-series data, APIs, QA' },
];

export const meta = {
  title: 'Ahad Rahman · Software and ML engineering',
  description:
    'First-year ECE student at Rice. Gesture recognition for accessible XR, a Gomoku engine, and production QA, each with its numbers.',
};

export interface ShortCard {
  title: string;
  context: string;
  dates: string;
  body: string;
  links: { label: string; href: string }[];
}

export const alsoShipped: ShortCard[] = [
  {
    title: 'NEST360 resources page',
    context: 'RiceApps',
    dates: 'Sep 2026 to present',
    body: 'Redesigned resources page for a newborn-health nonprofit, built from Figma with filtering, sorting and tags. Six merged pull requests.',
    links: [],
  },
  {
    title: 'ECODASH',
    context: 'Klein Hacks',
    dates: 'Feb 2026',
    body: 'Marketplace matching unwanted items with neighbors, haulers and recyclers. Next.js and Supabase. 3rd place, Group Innovation.',
    links: [],
  },
];

export const skills: { skill: string; evidence: string }[] = [
  { skill: 'Python, NumPy', evidence: 'Gomoku engine, gesture pipeline' },
  { skill: 'Machine learning (SVM, Random Forest, MiniRocket)', evidence: 'Gesture recognition' },
  { skill: 'Game-tree search, heuristic design', evidence: 'Gomoku engine' },
  { skill: 'Next.js, React, TypeScript', evidence: 'ECODASH, AscentUP fixes' },
  { skill: 'SQL, Supabase (PostgreSQL)', evidence: 'AscentUP, ECODASH' },
  { skill: 'API design, error handling', evidence: 'Alfred' },
  { skill: 'Docker, Git, debugging and QA', evidence: 'AscentUP, Alfred' },
  { skill: 'Figma to code, frontend components', evidence: 'NEST360' },
];

export const about: string[] = [
  'I build the thing, build a way to measure it, and report what the measurement says, including where it falls short.',
];

export interface Role {
  title: string;
  org: string;
  dates: string;
  body: string;
  link?: { label: string; href: string };
}

export const experience: Role[] = [
  {
    title: 'Incoming Intern',
    org: 'Amazon',
    dates: 'Summer 2027',
    body: '',
  },
  {
    title: 'Co-founder, backend',
    org: 'Alfred',
    dates: '',
    body: 'Built the backend API flows between the app and its services, with reliable error handling. Tested it on real, varied use, not just demos, and fixed what broke.',
    link: { label: 'meetalfred.app', href: 'https://www.meetalfred.app' },
  },
  {
    title: 'Undergraduate Researcher',
    org: 'Yamagami Lab, Rice University',
    dates: 'Sep 2026 to present',
    body: 'Building gesture recognition from video for accessible XR. Comparing SVM, Random Forest and MiniRocket on 121 self-recorded videos.',
  },
  {
    title: 'Software Engineer',
    org: 'RiceApps (NEST360)',
    dates: 'Sep 2026 to present',
    body: 'Shipped a redesigned resources page for a newborn-health nonprofit from a Figma design. Six merged pull requests.',
  },
  {
    title: 'Software Engineering Intern',
    org: 'AscentUP',
    dates: 'Jul to Aug 2026',
    body: 'QA on a health startup’s Next.js and Supabase app: 20 bugs found, 6 environment blockers fixed, 2 production fixes shipped.',
  },
  {
    title: 'Rice Emerging Scholars Program',
    org: 'Rice University',
    dates: 'Jun to Aug 2026',
    body: 'Gomoku engine in Python. Playtesting exposed a weak opening; fixing it took the engine from 14 of 20 to 20 of 20 against the hardest bot. STEM Symposium presenter.',
  },
];

export const education = {
  school: 'Rice University',
  degree: 'B.S. Electrical and Computer Engineering',
  dates: 'Expected May 2030',
  coursework:
    'Computational Thinking (Python), Fundamentals of Computer Engineering (digital logic, computer architecture), Multivariable Calculus, Mechanics, Bias and Medical Device Design.',
};

export const honors: string[] = [
  'Gates Scholar',
  'Amazon Future Engineer Scholar',
  'Rice Emerging Scholars Program',
  '3rd place, Group Innovation, Klein Hacks 2026',
  'Owl Edge Externship with GE Vernova, Winter 2026',
  'RiceApps, HackRice, SHPE, RSA Communications Team',
];

// Home page: the two-column introduction.
export const mission = {
  heading: ['An Engineer', 'Who Measures.'],
  paragraphs: [
    'I am a first-year Electrical and Computer Engineering student at Rice University, working between software and machine learning. I am a backend co-founder at Alfred, a researcher in the Yamagami Lab, and an incoming Amazon intern for Summer 2027.',
    'In the Yamagami Lab I am building gesture recognition from video, so that people with motor disabilities can use XR without a standard controller. I am comparing three time-series classifiers on a dataset I recorded myself.',
    'Before that, I ran QA on a health startup’s production app through AscentUP, finding 20 bugs and fixing the environment blockers that held the team up. I also built a Gomoku engine that went from 14 to 20 wins out of 20 against the hardest course bot.',
  ],
};

// Home page: the six-cell "What I Do" grid.
export const whatIDo: { title: string; body: string }[] = [
  {
    title: 'Machine Learning Research',
    body: 'Gesture recognition from video for accessible XR at the Yamagami Lab. SVM, Random Forest and MiniRocket each score above 95% on held-out recordings, in preliminary results.',
  },
  {
    title: 'Backend & APIs',
    body: 'Co-founder at Alfred. Built the API flows between the app and the services it relies on, with reliable handling of requests, responses and errors.',
  },
  {
    title: 'QA & Debugging',
    body: 'At AscentUP: 20 bugs found across 7 modules of a production app, 6 environment blockers fixed, and 2 fixes shipped to production.',
  },
  {
    title: 'Game AI',
    body: 'A Python Gomoku engine. Playtesting exposed a weak opening; fixing it took the engine from 14 to 20 wins out of 20 against the hardest bot.',
  },
  {
    title: 'Frontend',
    body: 'A resources page for the newborn-health nonprofit NEST360 through RiceApps, with six merged pull requests, and ECODASH, 3rd place at Klein Hacks.',
  },
  {
    title: 'Education',
    body: 'Electrical and Computer Engineering at Rice University, B.S. expected May 2030. Gates Scholar and Amazon Future Engineer Scholar.',
  },
];

// Portfolio page: selected recognition.
export const recognition: string[] = [
  'Gates Scholar',
  'Amazon Future Engineer Scholar, incoming Amazon intern for Summer 2027',
  'One of 38 first-year presentation spots, Rice STEM Symposium',
  '3rd place, Group Innovation, Klein Hacks 2026',
  'Rice Emerging Scholars Program',
];

// Experience page: the interactive timeline, oldest first.
export interface TimelinePoint {
  id: string;
  when: string;
  label: string;
  title: string;
  org: string;
  body: string;
  links: { label: string; href: string }[];
}

export const timeline: TimelinePoint[] = [
  {
    id: 'ecodash',
    when: 'Feb 2026',
    label: 'ECODASH',
    title: '3rd place, Group Innovation',
    org: 'Klein Hacks',
    body: 'Built and pitched a marketplace that matches unwanted items with neighbors, haulers and recyclers, in Next.js, React, TypeScript and Supabase, within the hackathon time limit.',
    links: [],
  },
  {
    id: 'resp',
    when: 'Jun 2026',
    label: 'Gomoku AI',
    title: 'Rice Emerging Scholars Program',
    org: 'Rice University',
    body: 'Built a Gomoku engine in Python with a hand-written evaluation. Playtesting exposed a weak opening; fixing it took the engine from 14 of 20 to 20 of 20 against the hardest bot. Presented in one of 38 first-year spots at Rice’s STEM Symposium.',
    links: [{ label: 'Case study', href: '/projects/gomoku' }],
  },
  {
    id: 'ascentup',
    when: 'Jul 2026',
    label: 'AscentUP',
    title: 'Software Engineering Intern',
    org: 'AscentUP, remote',
    body: 'QA across 7 modules of a partner health startup’s Next.js and Supabase app, with SQL checks against a 41-table database. 20 bugs found, 6 environment blockers fixed, 2 production fixes shipped.',
    links: [{ label: 'Case study', href: '/projects/ascentup' }],
  },
  {
    id: 'yamagami',
    when: 'Sep 2026',
    label: 'Yamagami Lab',
    title: 'Undergraduate Researcher',
    org: 'Yamagami Lab, Rice University',
    body: 'Building gesture recognition from video for accessible XR input. Comparing SVM, Random Forest and MiniRocket on 121 self-recorded videos; each scores above 95% on held-out recordings, in preliminary results.',
    links: [{ label: 'Case study', href: '/projects/gesture-recognition' }],
  },
  {
    id: 'riceapps',
    when: 'Sep 2026',
    label: 'RiceApps',
    title: 'Software Engineer',
    org: 'RiceApps (NEST360)',
    body: 'Shipped a redesigned resources page for NEST360, a newborn-health nonprofit, from a Figma design, with topic filtering, sorting and colour-coded tags. Six pull requests merged through code review.',
    links: [],
  },
  {
    id: 'alfred',
    when: 'Now',
    label: 'Alfred',
    title: 'Co-founder, backend',
    org: 'Alfred',
    body: 'Built and managed the API flows between the app and the services it depends on, so requests, responses and errors are handled reliably. Tested Alfred in real-world use, not just on demo cases, and turned what broke into bug fixes and design changes.',
    links: [{ label: 'meetalfred.app', href: 'https://www.meetalfred.app' }],
  },
  {
    id: 'amazon',
    when: 'Summer 2027',
    label: 'Amazon',
    title: 'Incoming Intern',
    org: 'Amazon',
    body: 'Joining Amazon as an intern in Summer 2027.',
    links: [],
  },
];

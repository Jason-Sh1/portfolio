// Single place to edit personal info shown on the site.
// Source of truth: the master résumé (recruiting repo) and public GitHub.
// By design: no graduation year and no GPA anywhere on the site.

export const profile = {
  name: 'Jason Shi',
  part: 'JS-1',
  descriptor: 'Software engineer building full-stack products, AI tools and systems code',
  school: 'Computer Science, University of Maryland · Minor in General Business',
  email: 'jshi1213@umd.edu',
  siteUrl: 'https://jasonshi.vercel.app',
  description:
    'Jason Shi: computer science student at the University of Maryland building full-stack products, AI tools and systems code, with software in production at Leidos.',
  links: [
    { label: 'GitHub', href: 'https://github.com/Jason-Sh1' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/shi-j' },
    { label: 'Email', href: 'mailto:jshi1213@umd.edu' },
  ],
};

/** Revision stamp: the month this site was last built and deployed. */
export const revision = new Date().toISOString().slice(0, 7);

// Keep this to five short lines: it is the first thing a screener reads.
export const features = [
  'Stack: Python, TypeScript, FastAPI, React, PostgreSQL, Claude API',
  'Software in production at Leidos, used by 30+ people and backed by 1,600+ tests',
  'Chest Route: a live web tool with 23,000+ visits from 136 countries in four weeks',
  'Systems code in C++, C and Go: a matching engine, a memory allocator, a job queue',
  '1st Place, AWS GenAI Innovation Hackathon',
];

/** Pin configuration: an 8-pin DIP. Left pins 1–4 top to bottom, right pins 5–8 bottom to top. */
export const pins = [
  { n: 1, label: 'Experience', href: '#experience' },
  { n: 2, label: 'Work', href: '#work' },
  { n: 3, label: 'Awards', href: '#awards' },
  { n: 4, label: 'Contact', href: '#contact' },
  { n: 5, label: 'Source', href: 'https://github.com/Jason-Sh1/portfolio' },
  { n: 6, label: 'LinkedIn', href: 'https://linkedin.com/in/shi-j' },
  { n: 7, label: 'GitHub', href: 'https://github.com/Jason-Sh1' },
  { n: 8, label: 'Email', href: 'mailto:jshi1213@umd.edu' },
];

// One short line per note. Leidos carries the measured results; the rest get one line each.
export const experience = [
  {
    period: 'May 2026 – now',
    role: 'Software Engineer Intern',
    org: 'Leidos',
    place: 'Reston, VA',
    notes: [
      'Built and launched a full-stack project portfolio tracker (FastAPI, React, PostgreSQL) used by 30+ people, replacing a 446-formula Excel workbook.',
      'Backed it with 1,600+ tests in CI, cut database queries per request by 67%, and shipped it to a NIST 800‑171 Azure environment.',
      'Built an LLM pipeline that scans 39 U.S. electric utilities for rate changes. Received a return offer.',
    ],
  },
  {
    period: 'Sept 2025 – now',
    role: 'Co-founder & Director of External Affairs',
    org: 'Claude Builder Club at UMD',
    place: 'College Park, MD',
    notes: [
      'Grew the club to 1,500+ members and recruited judges and sponsors for hackathons of up to 380+ participants.',
    ],
  },
  {
    period: 'Sept 2025 – May 2026',
    role: 'Software Engineer → Technical Lead',
    org: 'Campus Coders Crew',
    place: 'College Park, MD',
    notes: ["Led 6 developers building the Thai Student Association's website for its 700+ members."],
  },
  {
    period: '2023 – 2026',
    role: 'Museum Aid',
    org: 'National Air and Space Museum, Smithsonian',
    place: 'Washington, DC',
    notes: ['Presented aerospace and science demonstrations to museum visitors.'],
  },
];

export const qualifications = [
  { result: '1st Place', event: 'AWS GenAI Innovation Hackathon', note: 'PrepSync AI' },
  { result: '2nd Place', event: 'Google Build With AI Hackathon', note: '' },
  { result: '4th Place', event: 'Bitcamp, Advanced Data Science track', note: 'PortPulse' },
  { result: 'Selected', event: 'Databricks BrickFest', note: '' },
  { result: 'Selected', event: 'Humana Early Identification Program', note: 'IT track' },
  { result: 'Awarded', event: 'Presidential Scholar', note: 'University of Maryland' },
];

/** Smaller builds, all in private repositories. No datasheet; one line each. */
export const otherWork = [
  {
    name: 'evalkit',
    function: 'Regression tests for LLM behavior that gate CI',
    stack: 'Python, Anthropic SDK',
  },
  {
    name: 'UMD course data MCP server',
    function: 'Lets Claude answer UMD course and grade questions from live public data',
    stack: 'Python, MCP SDK',
  },
  {
    name: 'Hackathon judging platform',
    function: 'Weighted rubrics, conflict-free judge assignment, AI-drafted feedback',
    stack: 'Next.js, PostgreSQL',
  },
  {
    name: 'Sourced',
    function: 'News summaries in which every claim must quote a source sentence',
    stack: 'Next.js, pgvector',
  },
];

// Single place to edit personal info shown on the site.
// Source of truth: the master résumé (recruiting repo) and public GitHub.
// By design: no graduation year and no GPA anywhere on the site.

export const profile = {
  name: 'Jason Shi',
  headline: 'I’m Jason Shi. I\u00a0build software people use.',
  intro:
    'I study computer science at the University of Maryland and work as a software engineer intern at Leidos, where 30+ people use the tracker I built.',
  email: 'jshi1213@umd.edu',
  github: 'https://github.com/Jason-Sh1',
  linkedin: 'https://linkedin.com/in/shi-j',
  source: 'https://github.com/Jason-Sh1/portfolio',
  description:
    'Jason Shi: computer science student at the University of Maryland building full-stack products, AI tools and systems code, with software in production at Leidos.',
};

/** The Leidos tracker, drawn on the home page. Every figure is on the résumé. */
export const tracker = {
  formulas: 446,
  people: 30,
  cuts: [
    { percent: 67, label: 'fewer database queries per request' },
    { percent: 80, label: 'less desktop startup time' },
    { percent: 51, label: 'fewer reminder emails' },
  ],
};

export const experience = [
  {
    period: 'May 2026 to now',
    role: 'Software Engineer Intern',
    org: 'Leidos',
    place: 'Reston, VA',
    notes: [
      'Built and launched the portfolio tracker (FastAPI, async SQLAlchemy, React, PostgreSQL) in a private NIST 800-171 Azure environment with Microsoft Entra single sign-on, and ran a security audit that fixed an email HTML-injection flaw.',
      'Built a retrieval-augmented LLM pipeline that scans 39 U.S. electric utilities for upcoming rate changes, and an MCP server that checks whether Snowflake and PostgreSQL hold identical data.',
      'Received a return offer and stayed on part-time through the school year. Now building a multi-team version.',
    ],
  },
  {
    period: 'Sept 2025 to now',
    role: 'Co-founder, Director of External Affairs',
    org: 'Claude Builder Club at UMD',
    place: 'College Park, MD',
    notes: [
      'Grew the club to 1,500+ members and taught its hands-on Claude Code workshops.',
      'Brought in an Anthropic engineer for an MCP webinar, recruited judges and sponsors for two hackathons (the latest had 380+ participants), and judged 50+ AI/ML projects.',
    ],
  },
  {
    period: 'Sept 2025 to May 2026',
    role: 'Software Engineer, then Technical Lead',
    org: 'Campus Coders Crew',
    place: 'College Park, MD',
    notes: [
      "Led 6 developers through a two-semester build of the Thai Student Association’s website for its 700+ members, and launched it on time.",
    ],
  },
  {
    period: '2023 to 2026',
    role: 'Museum Aid',
    org: 'Smithsonian National Air and Space Museum',
    place: 'Washington, DC',
    notes: ['Presented interactive aerospace and science demonstrations to museum visitors.'],
  },
];

export const honors = [
  { result: '1st place', event: 'AWS GenAI Innovation Hackathon', note: 'with PrepSync AI' },
  { result: '2nd place', event: 'Google Build With AI Hackathon', note: '' },
  { result: '4th place', event: 'Bitcamp, Advanced Data Science track', note: 'with PortPulse' },
  { result: 'Selected', event: 'Databricks BrickFest', note: '' },
  { result: 'Selected', event: 'Humana Early Identification Program', note: 'IT track' },
  { result: 'Awarded', event: 'Presidential Scholar', note: 'University of Maryland' },
];

export const about = [
  'I like problems that have to work end to end, from the database to the screen someone relies on every day. I also like measuring the parts underneath: a matching engine, a memory allocator, a job queue with failures injected on purpose.',
  'Most of what I build now uses AI, and I treat it like any other dependency: it gets tests, access control and review before anyone depends on it. On Chest Route I directed AI coding agents under one rule: every substantial change goes to a fresh agent that sees only the brief and the code. A few releases went out before or without that review, and the project log says which.',
];

/** Smaller builds, all in private repositories, so none of them link anywhere. */
export const otherWork = [
  { name: 'evalkit', what: 'Regression tests for LLM behavior that can block a release in CI' },
  { name: 'UMD course data MCP server', what: 'Lets Claude answer course, section, professor and grade questions from live public data' },
  { name: 'Hackathon judging platform', what: 'Weighted rubrics, conflict-free judge assignment and judge-bias correction; not used at an event yet' },
  { name: 'Sourced', what: 'A news-summary prototype where every claim must quote the sentence it came from' },
];

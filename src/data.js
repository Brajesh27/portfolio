// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Sai Brajesh Yasani',
  shortName: 'Sai Brajesh',
  role: 'Software Developer',
  roles: ['Software Developer', 'Full-stack builder', 'Java & Spring Boot', 'React developer', 'Test automation'],
  location: 'Antigonish, Nova Scotia',
  tagline:
    'Computer Science master’s student at StFX with a year of industry experience in software testing. I build full-stack apps with Java, Spring Boot and React.',
  availability: 'Open to an 8-month (or 4-month) software co-op starting May 2027 — willing to relocate.',
  email: '', // add your email here, e.g. 'you@stfx.ca' — the Email button appears once filled in
  resumeUrl: '', // optional: link to a PDF of your resume, e.g. '/resume.pdf' in /public
  links: {
    github: 'https://github.com/Brajesh27',
    linkedin: 'https://www.linkedin.com/in/yasani-sai-brajesh',
  },
};

export const about = [
  'I studied Computer Science & Engineering with a specialisation in Data Science (ML & AI) at Lovely Professional University, then spent a year at Frugal Testing in Hyderabad as a Software Developer in Test — writing automated tests and learning how real products break.',
  'Today I’m doing my master’s at St. Francis Xavier University, working through advanced algorithms and software engineering while building projects end to end. I also built and ran a small farm-stay business, which taught me to ship software for real users — including myself.',
  'Outside class I serve as the Graduate Studies Student Senator at StFX and compete in Codeforces and LeetCode contests to keep my problem-solving sharp.',
];

// Lines printed by the hero's test runner
export const testRun = {
  command: 'npm test sai-brajesh',
  suite: 'candidate.spec.js',
  checks: [
    'builds full-stack apps with Java, Spring Boot & React',
    'has 1 year of industry experience as an SDET',
    'ships software real users depend on',
    'studies advanced algorithms at StFX',
    'serves as Graduate Studies Student Senator at StFX',
    'is available for a co-op from May 2027',
  ],
};

export const stats = [
  { value: 1, suffix: ' yr', label: 'industry experience as an SDET' },
  { value: 4, suffix: '', label: 'properties run on my own booking app' },
  { value: 8, suffix: ' mo', label: 'co-op term I’m looking for from May 2027' },
];

export const projects = [
  {
    name: 'TaskTrail',
    icon: { name: 'task', color: 'cobalt', accent: 'lime' },
    status: 'In progress',
    summary:
      'An employee work-tracking web app. Managers assign tasks, employees mark them complete with timestamps, unfinished work carries forward with a day count, and each employee gets an end-of-day efficiency score.',
    highlights: [
      'Separate onboarding flows for managers and employees',
      'Carry-forward logic for incomplete tasks',
      'Daily efficiency metrics and team messaging',
    ],
    stack: ['Java', 'Spring Boot', 'OOP', 'REST'],
    repo: '', // add the GitHub link once the repo is public
    demo: '',
  },
  {
    name: 'Yasani — Booking Manager',
    icon: { name: 'house', color: 'coral', accent: 'cobalt' },
    status: 'In use',
    summary:
      'A booking management app I built to run reservations across four farmhouse properties — availability, guest bookings and per-property views in one place.',
    highlights: [
      'Manages bookings for four properties from one dashboard',
      'Supabase backend for auth and data',
      'Built for a real business with real daily use',
    ],
    stack: ['React', 'Vite', 'Supabase', 'JavaScript'],
    repo: '',
    demo: '',
  },
];

export const experience = [
  {
    role: 'Software Developer in Test (SDET)',
    icon: { name: 'shield', color: 'cobalt', accent: 'lime' },
    org: 'Frugal Testing',
    place: 'Hyderabad, India',
    period: 'Sep 2023 – Sep 2024',
    hash: 'a3f9c21',
    branch: 'career',
    points: [
      'Wrote and maintained automated test suites for client web applications.',
      'Worked with developers to reproduce, document and verify fixes for defects.',
    ],
  },
  {
    role: 'Founder & Operator',
    icon: { name: 'house', color: 'lime', accent: 'coral' },
    org: 'Farmstay (LPK, GVR & Aaranya Farm Houses)',
    place: 'India',
    period: 'Past',
    hash: '7be04d8',
    branch: 'farmstay',
    points: [
      'Ran bookings, marketing and operations for four farmhouse properties.',
      'Built Yasani, an in-house booking app, and ran Meta lead-generation ads.',
    ],
  },
  {
    role: 'Store Associate',
    icon: { name: 'briefcase', color: 'coral', accent: 'lime' },
    org: 'Needs Convenience',
    place: 'Antigonish, NS',
    period: 'Aug 2026 – Present',
    hash: 'e1c58fa',
    branch: 'main',
    points: ['Part-time alongside graduate studies.'],
  },
];

export const education = [
  {
    degree: 'Master’s, Computer Science',
    school: 'St. Francis Xavier University',
    place: 'Antigonish, NS',
    period: '2026 – Present',
    note: 'Advanced Algorithms · Software Engineering · Graduate Seminar · Co-op',
  },
  {
    degree: 'B.Tech, Computer Science & Engineering (Data Science – ML & AI)',
    school: 'Lovely Professional University',
    place: 'Punjab, India',
    period: '2020 – 2024',
    note: '',
  },
];

export const skills = [
  { label: 'Languages', icon: { name: 'code', color: 'cobalt', accent: 'lime' }, items: ['Java', 'JavaScript', 'Python', 'SQL'] },
  { label: 'Frameworks', icon: { name: 'layers', color: 'coral', accent: 'cobalt' }, items: ['Spring Boot', 'React', 'Vite'] },
  { label: 'Testing', icon: { name: 'shield', color: 'lime', accent: 'cobalt' }, items: ['Test automation', 'Manual & regression testing', 'Debugging'] },
  { label: 'Tools', icon: { name: 'gear', color: 'cobalt', accent: 'coral' }, items: ['Git & GitHub', 'Supabase', 'VS Code'] },
];

export const leadership = [
  'Graduate Studies Student Senator, StFX (2026–27) — Senate Library Committee',
];

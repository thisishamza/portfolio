import type {
  Certification,
  Education,
  Experience,
  OtherProject,
  Profile,
  Project,
  SideProject,
  SkillGroup,
  Stat,
} from '../types';

export const profile: Profile = {
  name: 'Muhammad Hamza',
  title: 'SDET / QA Automation Engineer',
  location: 'Pakistan',
  availability: 'open to remote roles',
  summary:
    '6+ years in software engineering, specializing in test automation for web, API and backend systems. At Thomson Reuters, co-designed a geolocation automation framework covering 40+ countries and contributed 450+ tests to a 1,200+ test enterprise regression suite.',
  email: 'mh.muhammadhamza97@gmail.com',
  github: 'https://github.com/thisishamza',
  linkedin: 'https://www.linkedin.com/in/muhammadhamza10',
  resumeUrl: '/resume.pdf',
};

export const stats: Stat[] = [
  { id: 'years', value: 6, suffix: '+', label: 'Years in software engineering' },
  { id: 'countries', value: 40, suffix: '+', label: 'Countries covered' },
  { id: 'tests', value: 450, suffix: '+', label: 'Tests contributed' },
  { id: 'downloads', value: 1, suffix: 'M+', label: 'Downloads on the Tasdeeq app' },
];

export const experience: Experience[] = [
  {
    id: 'thomson-reuters',
    role: 'QA Automation Engineer',
    company: 'Thomson Reuters',
    period: 'Apr 2022 – Sep 2026',
    location: 'Remote',
    suite: 'tests/test_thomson_reuters.py',
    details: [
      'Playwright, Pytest, BrowserStack, Jenkins, GitHub Actions, Allure reporting',
      'Axe accessibility checks in CI/CD',
      'Datadog synthetic monitoring',
    ],
  },
  {
    id: 'tasdeeq',
    role: 'Software Engineer',
    company: 'Tasdeeq',
    period: 'Oct 2021 – Apr 2022',
    location: 'Lahore',
    suite: 'tests/test_tasdeeq.py',
    details: [
      'Django REST backend for a mobile app with 1M+ downloads',
      '50+ APIs',
      'JMeter performance testing',
    ],
  },
  {
    id: 'techleadz',
    role: 'Software Engineer',
    company: 'TechLeadz',
    period: 'Aug 2020 – Sep 2021',
    location: 'Lahore',
    suite: 'tests/test_techleadz.py',
    details: [
      'SharePoint site-provisioning automation (cut creation time by 30%)',
      'HubSpot, Indeed, Google Jobs, LinkedIn and Hunter.io integrations',
      'AWS SES',
    ],
  },
];

export const education: Education = {
  degree: 'BSc Computer Science',
  institution: 'National University of Computer and Emerging Sciences',
  location: 'Pakistan',
};

export const featuredProjects: Project[] = [
  {
    id: 'geolocation-framework',
    name: 'Geolocation Automation Framework',
    context: 'Thomson Reuters',
    stack: ['Playwright', 'Pytest', 'BrowserStack'],
  },
  {
    id: 'regression-suite',
    name: 'Reuters Enterprise Regression Suite',
    context: 'Thomson Reuters',
    stack: ['Pytest', 'Jenkins', 'Allure'],
  },
  {
    id: 'accessibility-ci',
    name: 'Accessibility Automation in CI/CD',
    context: 'Thomson Reuters',
    stack: ['Axe', 'GitHub Actions', 'Jenkins'],
  },
  {
    id: 'tasdeeq-backend',
    name: 'Tasdeeq Mobile App Backend',
    context: 'Tasdeeq',
    stack: ['Django', 'DRF', 'JMeter'],
  },
];

export const sideProjects: SideProject[] = [
  {
    id: 'wortara',
    name: 'Wortara',
    description:
      'A German vocabulary app for A1–A2 learners. Spaced repetition, daily goals, streaks and mastery tracking help words stick across nouns, articles, verbs and everyday phrases.',
    stack: ['Next.js', 'Cloudflare Workers'],
    url: 'https://wortara.muhammadhamza.workers.dev/',
  },
  {
    id: 'qa-practice-lab',
    name: 'QA Practice Lab',
    description:
      'A hands-on learning lab for software testers: 12 tracks, 53 practice scenarios and 12 guides. Learners hunt seeded bugs and submit structured bug reports that are scored out of 100.',
    stack: ['React', 'Cloudflare Pages'],
    url: 'https://qa-practice-lab.pages.dev/',
  },
  {
    id: 'physiofit',
    name: 'Physiofit Rehabilitation Centre',
    description:
      'A website for a physiotherapy clinic in Multan, Pakistan. It covers care pathways, therapist profiles, patient guides, an FAQ and booking by call or WhatsApp.',
    stack: ['Astro', 'Cloudflare Pages'],
    url: 'https://physiofitrehab.pages.dev/',
  },
];

export const certifications: Certification[] = [
  {
    id: 'api-test-automation-postman',
    name: 'API Test Automation with Postman',
    issuer: 'Test Automation University',
  },
  { id: 'introduction-to-pytest', name: 'Introduction to Pytest', issuer: 'Applitools' },
  {
    id: 'introduction-to-cypress',
    name: 'Introduction to Cypress',
    issuer: 'Test Automation University',
  },
  {
    id: 'intermediate-regression-test-writing',
    name: 'Intermediate Regression Test Writing',
    issuer: 'SecureFlag',
  },
  { id: 'api-testing-with-ai', name: 'API Testing with AI', issuer: 'ShiftSync' },
  {
    id: 'playwright-agentic-ai',
    name: 'Playwright & Agentic AI: Building Autonomous Test Frameworks',
    issuer: 'Test Automation University',
  },
  {
    id: 'claude-code-fundamentals',
    name: 'Claude Code and Claude Fundamentals',
    issuer: 'Anthropic',
  },
];

export const otherProjects: OtherProject[] = [
  { id: 'datadog-synthetic', name: 'Datadog Synthetic Monitoring', area: 'Monitoring' },
  { id: 'tasdeeq-tests', name: 'Tasdeeq Backend Test Suite', area: 'Testing' },
  { id: 'python-toolkit', name: 'Python Automation Toolkit', area: 'Tooling' },
  { id: 'findbusinessesforsale', name: 'FindBusinessesForSale', area: 'Web' },
  { id: 'bc-water-well', name: 'BC Water Well', area: 'Web' },
  { id: 'atg-travel', name: 'ATG Travel', area: 'Web' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'automation',
    title: 'Automation',
    items: ['Playwright', 'Pytest', 'Selenium', 'Cypress', 'Postman'],
  },
  {
    id: 'testing',
    title: 'Testing',
    items: [
      'UI',
      'API',
      'Integration',
      'Regression',
      'Accessibility',
      'Performance/load',
      'Cross-browser',
      'Mobile web',
    ],
  },
  {
    id: 'ci-cd',
    title: 'CI/CD & Infrastructure',
    items: ['Jenkins', 'GitHub Actions', 'Docker', 'Git', 'BrowserStack', 'Allure Reporting'],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Performance',
    items: ['Datadog Synthetic Monitoring', 'JMeter'],
  },
  {
    id: 'programming-backend',
    title: 'Programming & Backend',
    items: ['Python', 'JavaScript', 'SQL', 'Django', 'Django REST Framework'],
  },
];

import type {
  About,
  Certification,
  Education,
  Experience,
  OtherProject,
  PipelineStep,
  Profile,
  Project,
  SideProject,
  SkillGroup,
  Stat,
} from '../types';

export const profile: Profile = {
  name: 'Muhammad Hamza',
  title: 'Senior QA Automation Engineer',
  location: 'Pakistan',
  availability: 'Open to remote roles',
  headline: 'I make software harder to break.',
  subline:
    'Specializing in scalable automation frameworks, API testing, and CI/CD quality gates. I build systems that catch regressions before they reach users.',
  email: 'mh.muhammadhamza97@gmail.com',
  github: 'https://github.com/thisishamza',
  linkedin: 'https://www.linkedin.com/in/muhammadhamza10',
  medium: 'https://muhammadhamzaa.medium.com/',
  resumeUrl: '/resume.pdf',
};

export const about: About = {
  paragraph:
    "I'm Muhammad, a QA automation engineer who started as a backend developer. That background is why I test the way I do: I read the API and the data model before I write a single locator. I like frameworks that stay readable a year later, and suites that fail for real reasons, not flaky ones. I'm looking for remote SDET roles where quality is part of how the team builds.",
  // photo: '/portrait.jpg' — add a photo path here to show a circular portrait.
};

export const stats: Stat[] = [
  { id: 'years', value: 6, suffix: '+', label: 'Years in software engineering' },
  { id: 'countries', value: 40, suffix: '+', label: 'Countries covered' },
  { id: 'tests', value: 1000, suffix: '+', label: 'Tests contributed' },
  { id: 'downloads', value: 1, suffix: 'M+', label: 'Downloads on the Tasdeeq app' },
];

export const experience: Experience[] = [
  {
    id: 'thomson-reuters',
    role: 'QA Automation Engineer',
    company: 'Thomson Reuters',
    period: 'Apr 2022 – Sep 2026',
    location: 'Remote',
    suite: 'test_thomson_reuters.py',
    outcomes: [
      'Co-designed the Playwright + Pytest framework that validates Reuters content across Chrome, Safari and mobile in every supported country.',
      'Added tests to a 1,800+ test regression suite that runs in under 24 minutes on 10 parallel workers, and helped cut manual regression from 3 days to half a day per release in a four-person QA team.',
      'Put Axe accessibility checks into CI so WCAG regressions are caught on every pull request, not in periodic audits.',
      'Cut synthetic-monitoring cost by grouping tests with similar coverage.',
    ],
  },
  {
    id: 'tasdeeq',
    role: 'Software Engineer',
    company: 'Tasdeeq',
    period: 'Oct 2021 – Apr 2022',
    location: 'Lahore',
    suite: 'test_tasdeeq.py',
    outcomes: [
      'Built the Django backend for a credit-report app.',
      'Designed and shipped 50+ Django REST APIs, including OTP login, reporting and vouchers.',
      'Load-tested credit-report, OTP and sign-up flows with JMeter.',
    ],
  },
  {
    id: 'techleadz',
    role: 'Software Engineer',
    company: 'TechLeadz',
    period: 'Aug 2020 – Sep 2021',
    location: 'Lahore',
    suite: 'test_techleadz.py',
    outcomes: [
      'Automated SharePoint site provisioning, cutting creation time by 30%.',
      'Connected HubSpot, Indeed, Google Jobs, LinkedIn and Hunter.io into one lead-generation workflow.',
    ],
  },
];

export const education: Education = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'National University of Computer and Emerging Sciences',
  location: 'Pakistan',
};

export const featuredProjects: Project[] = [
  {
    id: 'geolocation-framework',
    name: 'Geolocation Automation Framework',
    context: 'Thomson Reuters',
    summary:
      'One framework that validates Reuters content for every supported country, across browsers and mobile.',
    metric: '40+ countries',
    stack: ['Playwright', 'Pytest', 'BrowserStack'],
  },
  {
    id: 'regression-suite',
    name: 'Reuters Enterprise Regression Suite',
    context: 'Thomson Reuters',
    summary: '1,000+ tests in a 1,800+ suite that runs in under 24 minutes.',
    metric: '1,800+ tests',
    stack: ['Pytest', 'Jenkins', 'Allure'],
  },
  {
    id: 'accessibility-ci',
    name: 'Accessibility Automation in CI/CD',
    context: 'Thomson Reuters',
    summary:
      'Axe checks on every pull request, so accessibility bugs are fixed during review.',
    metric: 'Every PR',
    stack: ['Axe', 'GitHub Actions', 'Jenkins'],
  },
  {
    id: 'tasdeeq-backend',
    name: 'Tasdeeq Mobile App Backend',
    context: 'Tasdeeq',
    summary: '50+ REST APIs behind a credit-report app.',
    metric: '1M+ downloads',
    stack: ['Django', 'DRF', 'JMeter'],
  },
];

export const testingPipeline: PipelineStep[] = [
  {
    id: 'commit',
    title: 'Commit',
    caption: 'Every change starts as a commit to the repository.',
  },
  {
    id: 'lint-unit',
    title: 'Lint & unit',
    caption: 'Fast checks catch lint errors and unit failures before a browser starts.',
  },
  {
    id: 'playwright',
    title: 'Playwright',
    caption: 'The suite runs against Chrome, Safari and mobile.',
  },
  {
    id: 'axe',
    title: 'Axe accessibility',
    caption: 'Axe checks run in CI, so WCAG regressions are caught on every pull request.',
  },
  {
    id: 'allure',
    title: 'Allure report',
    caption: 'Allure reports show what passed and what failed.',
  },
  {
    id: 'datadog',
    title: 'Datadog synthetic monitoring',
    caption: 'Datadog synthetic checks watch critical flows after release.',
  },
];

export const sideProjects: SideProject[] = [
  {
    id: 'khataonline',
    name: 'KhataOnline',
    description:
      'An offline-first ledger app for Pakistani shops. Shop owners track customer khatas, daily cash, expenses, inventory and reports on the device. No account, server or network is needed.',
    preview: 'khata',
    highlights: [
      'Customer khatas, daily cashbook, expenses and inventory on one device.',
      'CSV and PDF reports, plus JSON backup and restore.',
      'PIN and biometric lock keep the ledger private.',
    ],
    stack: ['React Native', 'WatermelonDB', 'Kotlin'],
  },
  {
    id: 'zamanat',
    name: 'Zamanat',
    description:
      'An Android app that keeps product warranties, receipts and brand support details in one place. All data stays offline in a local database.',
    preview: 'zamanat',
    highlights: [
      'Warranty dates, coverage and notes for every product.',
      'Receipt and invoice details next to brand support contacts.',
      'Offline storage with background reminder support.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Room'],
  },
  {
    id: 'wortara',
    name: 'Wortara',
    description:
      'A German vocabulary app for A1–A2 learners. Spaced repetition, daily goals, streaks and mastery tracking help words stick across nouns, articles, verbs and everyday phrases.',
    preview: 'vocab',
    stack: ['Next.js', 'Cloudflare Workers'],
    url: 'https://wortara.muhammadhamza.workers.dev/',
  },
  {
    id: 'qa-practice-lab',
    name: 'QA Practice Lab',
    description:
      'A hands-on learning lab for software testers: 12 tracks, 53 practice scenarios and 12 guides. Learners hunt seeded bugs and submit structured bug reports that are scored out of 100.',
    preview: 'lab',
    stack: ['React', 'Cloudflare Pages'],
    url: 'https://qa-practice-lab.pages.dev/',
  },
  {
    id: 'physiofit',
    name: 'Physiofit Rehabilitation Centre',
    description:
      'A website for a physiotherapy clinic in Multan, Pakistan. It covers care pathways, therapist profiles, patient guides, an FAQ and booking by call or WhatsApp.',
    preview: 'clinic',
    stack: ['Astro', 'Cloudflare Pages'],
    url: 'https://physiofitrehab.pages.dev/',
  },
];

export const certifications: Certification[] = [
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
  {
    id: 'introduction-to-pytest',
    name: 'Introduction to Pytest',
    issuer: 'Applitools',
  },
  {
    id: 'api-test-automation-postman',
    name: 'API Test Automation with Postman',
    issuer: 'Test Automation University',
  },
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
  {
    id: 'api-testing-with-ai',
    name: 'API Testing with AI',
    issuer: 'ShiftSync',
  },
];

export const otherProjects: OtherProject[] = [
  { id: 'datadog-synthetic', name: 'Datadog Synthetic Monitoring' },
  { id: 'tasdeeq-tests', name: 'Tasdeeq Backend Test Suite' },
  { id: 'python-toolkit', name: 'Python Automation Toolkit' },
  { id: 'findbusinessesforsale', name: 'FindBusinessesForSale' },
  { id: 'bc-water-well', name: 'BC Water Well' },
  { id: 'atg-travel', name: 'ATG Travel' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'automation',
    title: 'Automation',
    items: [
      { name: 'Playwright', daily: true },
      { name: 'Pytest', daily: true },
      { name: 'Selenium' },
      { name: 'Cypress' },
      { name: 'Postman' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    items: [
      { name: 'UI' },
      { name: 'API' },
      { name: 'Integration' },
      { name: 'Regression' },
      { name: 'Accessibility' },
      { name: 'Performance/load' },
      { name: 'Cross-browser' },
      { name: 'Mobile web' },
    ],
  },
  {
    id: 'ci-cd-monitoring',
    title: 'CI/CD & Monitoring',
    items: [
      { name: 'GitHub Actions', daily: true },
      { name: 'Jenkins' },
      { name: 'Docker' },
      { name: 'Git' },
      { name: 'BrowserStack' },
      { name: 'Allure Reporting' },
      { name: 'Datadog Synthetic Monitoring' },
      { name: 'JMeter' },
    ],
  },
  {
    id: 'programming-backend',
    title: 'Programming & Backend',
    items: [
      { name: 'Python', daily: true },
      { name: 'Django', daily: true },
      { name: 'Django REST Framework' },
      { name: 'JavaScript' },
      { name: 'SQL' },
    ],
  },
];

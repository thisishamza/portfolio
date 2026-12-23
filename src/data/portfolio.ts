import type {
  About,
  Article,
  Certification,
  EarlierProject,
  Education,
  Experience,
  OtherProject,
  PipelineStep,
  Profile,
  Project,
  Repo,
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
    "I'm Muhammad, a QA automation engineer who started as a backend developer. That background is why I read the API and data model before I write a locator, and why I build suites that fail for real reasons, not flaky ones.",
  // photo: '/portrait.jpg' — add a photo path here to show a circular portrait.
};

export const stats: Stat[] = [
  { id: 'years', value: 6, suffix: '+', label: 'Years in software engineering' },
  { id: 'countries', value: 40, suffix: '+', label: 'Countries validated by one framework' },
  { id: 'tests', value: 1000, suffix: '+', label: 'Tests contributed' },
  {
    id: 'regression-time',
    value: 6,
    suffix: '×',
    label: 'Faster release regression (3 days to ½ day)',
  },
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
      'Cut synthetic-monitoring cost by over 35% by grouping tests with similar coverage.',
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
      'Co-architected the Django and Django REST Framework backend, and built the core credit-report retrieval flow for the Tasdeeq mobile app end to end.',
      'Wrote Django unit tests that covered about 85% of the backend codebase.',
      'Load-tested the credit-report, OTP and sign-up flows with JMeter.',
      'Worked with product and engineering teams on testability and release readiness.',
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
      'Automated SharePoint site provisioning across 35+ sites, cutting creation time by 30%.',
      'Connected HubSpot, Indeed, Google Jobs, LinkedIn and Hunter.io into one lead-generation workflow.',
      'Built data pipelines that pull marketing analytics from Amazon SES and ActiveCampaign APIs.',
      'Developed and maintained Django and Django REST Framework applications deployed on AWS EC2.',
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
      'One framework that checks Reuters content in every supported country, on desktop and mobile.',
    details:
      'My team and I built this framework with Playwright and Pytest to test how Reuters.com looks and works in 40 countries. It runs on Chrome, Safari and mobile devices through BrowserStack. Jenkins and GitHub Actions run it in CI, and Allure gives the team a report after each run.',
    metric: '40+ countries',
    stack: ['Playwright', 'Pytest', 'BrowserStack', 'Jenkins', 'Allure'],
  },
  {
    id: 'regression-suite',
    name: 'Reuters Enterprise Regression Suite',
    context: 'Thomson Reuters',
    summary: '1,000+ tests in a 1,800+ suite that runs in under 24 minutes.',
    details:
      'I automated the journeys that matter most on Reuters.com: short-form video, account flows, sign-up and subscription paths, and OneTrust consent behaviour. I also reviewed the team\'s automation code and helped shape the framework and test strategy in a four-person QA team.',
    metric: '1,800+ test suite',
    stack: ['Python', 'Playwright', 'Pytest', 'Page Object Model'],
  },
  {
    id: 'accessibility-ci',
    name: 'Accessibility Automation in CI/CD',
    context: 'Thomson Reuters',
    summary:
      'Axe checks on every pull request, so accessibility bugs are fixed during review.',
    details:
      'I added Axe accessibility checks to the CI/CD pipeline. WCAG issues now show up on every pull request instead of in a periodic audit. I covered the account and reader-facing journeys we cared about most, and helped teams sort through the findings before merge.',
    metric: 'Every PR',
    stack: ['Axe', 'Playwright', 'GitHub Actions', 'Jenkins'],
  },
  {
    id: 'tasdeeq-backend',
    name: 'Tasdeeq Mobile App Backend',
    context: 'Tasdeeq',
    summary: '50+ REST APIs behind a credit-report app.',
    details:
      'I helped design and build the Django REST backend for Tasdeeq\'s mobile app, a licensed credit bureau product. We shipped 50+ APIs for OTP login, credit reports and vouchers. The service runs on PostgreSQL and AWS EC2, and the app has been downloaded more than 1 million times.',
    metric: '1M+ downloads',
    stack: ['Django', 'DRF', 'PostgreSQL', 'AWS EC2'],
    url: 'https://tasdeeq.com/app/',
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
    caption: 'Lint and unit checks fail fast, before a browser starts.',
  },
  {
    id: 'playwright',
    title: 'Playwright',
    caption: 'The suite runs on Chrome, Safari and mobile.',
  },
  {
    id: 'axe',
    title: 'Axe accessibility',
    caption: 'Axe checks catch WCAG regressions on every pull request.',
  },
  {
    id: 'allure',
    title: 'Allure report',
    caption: 'Allure reports show what passed and what failed.',
  },
  {
    id: 'datadog',
    title: 'Synthetic monitoring',
    caption: 'Datadog checks critical flows after release.',
  },
];

// Web apps first, then mobile apps. Mark up to two products with featured: true to render them larger.
export const sideProjects: SideProject[] = [
  {
    id: 'qa-practice-lab',
    name: 'QA Practice Lab',
    description:
      'A hands-on lab for testers with 12 tracks, 53 bug-hunting scenarios and 12 guides.',
    preview: 'lab',
    stack: ['React', 'Cloudflare Pages'],
    url: 'https://qa-practice-lab.pages.dev/',
    featured: true,
  },
  {
    id: 'wortara',
    name: 'Wortara',
    description:
      'A German A1–A2 vocabulary app with spaced repetition, daily goals and streaks.',
    preview: 'vocab',
    stack: ['Next.js', 'Cloudflare Workers'],
    url: 'https://wortara.muhammadhamza.workers.dev/',
  },
  {
    id: 'physiofit',
    name: 'Physiofit Rehabilitation Centre',
    description:
      'A clinic website in Multan, with care services, therapists, guides and WhatsApp booking.',
    preview: 'clinic',
    stack: ['Astro', 'Cloudflare Pages'],
    url: 'https://physiofitrehab.pages.dev/',
  },
  {
    id: 'khataonline',
    name: 'KhataOnline',
    description:
      'An offline-first ledger app for Pakistani shops: khatas, cashbook, expenses and inventory.',
    preview: 'khata',
    stack: ['React Native', 'WatermelonDB', 'Kotlin'],
  },
  {
    id: 'zamanat',
    name: 'Zamanat',
    description:
      'An offline Android app that keeps warranties, receipts and support details in one place.',
    preview: 'zamanat',
    stack: ['Kotlin', 'Jetpack Compose', 'Room'],
  },
];

export const earlierProjects: EarlierProject[] = [
  {
    id: 'findbusinessesforsale',
    name: 'FindBusinessesForSale',
    summary: 'A Canadian marketplace for buying and selling businesses, with search, filters and lead capture.',
  },
  {
    id: 'bc-water-well',
    name: 'BC Water Well',
    summary: 'A directory and lead-routing site for water-well operators in British Columbia.',
  },
  {
    id: 'atg-travel',
    name: 'ATG Travel',
    summary: 'A business travel and events platform covering 150+ countries, built on Laravel and Django.',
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
    id: 'api-testing-with-ai',
    name: 'API Testing with AI',
    issuer: 'ShiftSync',
  },
  {
    id: 'api-test-automation-postman',
    name: 'API Test Automation with Postman',
    issuer: 'Test Automation University',
  },
  {
    id: 'intermediate-regression-test-writing',
    name: 'Intermediate Regression Test Writing',
    issuer: 'SecureFlag',
  },
  {
    id: 'introduction-to-pytest',
    name: 'Introduction to Pytest',
    issuer: 'Applitools',
  },
  {
    id: 'introduction-to-cypress',
    name: 'Introduction to Cypress',
    issuer: 'Test Automation University',
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: 'datadog-synthetic',
    name: 'Datadog Synthetic Monitoring',
    context: 'Thomson Reuters',
    summary: "Synthetic checks on Reuters.com's most important flows, grouped to cut monitoring cost by over 35%.",
    stack: ['Datadog', 'Synthetic Monitoring', 'JavaScript'],
  },
  {
    id: 'tasdeeq-tests',
    name: 'Tasdeeq Backend Test Suite',
    context: 'Tasdeeq',
    summary: 'Django unit tests for the Tasdeeq APIs, plus JMeter load tests on the same endpoints.',
    stack: ['Django', 'Pytest', 'JMeter', 'Postman'],
  },
  {
    id: 'python-toolkit',
    name: 'Python Automation Toolkit',
    context: 'TechLeadz',
    summary: 'Python scripts for SharePoint setup, lead-gen APIs and marketing data pulls.',
    stack: ['Python', 'HubSpot API', 'LinkedIn API', 'Hunter.io', 'Amazon SES', 'ActiveCampaign'],
  },
];

// Repos with description 'TODO' are hidden on the page.
export const repos: Repo[] = [
  {
    name: 'pytest-playwright-framework',
    url: 'https://github.com/thisishamza/pytest-playwright-framework',
    description: 'Pytest, Playwright and Page Object Model UI framework.',
    tags: ['Python', 'Pytest', 'Playwright', 'Allure', 'Docker'],
  },
  {
    name: 'agentic-playwright',
    url: 'https://github.com/thisishamza/agentic-playwright',
    description: 'Playwright UI and API suite against the public Toolshop practice app.',
    tags: ['TypeScript', 'Playwright', 'API Testing', 'Zod'],
  },
];

// Add { title, url, source } entries here to show the Writing row above Contact.
export const articles: Article[] = [];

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

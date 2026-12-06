import type {Project} from '@site/src/components/ProjectCard';

export const publishedArticles: Project[] = [
  {
    title: 'Technical Writing for Engineers',
    description: 'A practical introduction to writing technical documentation for software engineers who document the systems they build.',
    href: 'https://www.literally.dev/resources/technical-writing-for-engineers',
    detail: 'Literally · Engineers and developer advocates',
  },
  {
    title: 'The Evolution of Git Metrics',
    description: 'How repository data evolved into delivery metrics, and how engineering teams can use it to spot bottlenecks.',
    href: 'https://gitdailies.com/articles/evolution-of-git-metrics/',
    detail: 'GitDailies · Engineering managers and software teams',
  },
];

export const workSections = [
  {
    id: 'documentation-engineering',
    title: 'Documentation engineering',
    summary: 'Publishing pipelines, content migration, and automation.',
    projects: [
      {
        title: 'Migrating from MadCap Flare to docs-as-code',
        description: 'Moving a documentation library to Git and publishing AsciiDoc with Antora.',
        href: '/docs/engineering/documentation-migration',
        detail: 'Case study · Git, AsciiDoc, Antora, CI/CD',
      },
      {
        title: 'Automating release notes',
        description: 'Turning product owners’ Confluence drafts into release notes for six products.',
        href: '/docs/engineering/release-notes-automation',
        detail: 'Case study · Python, PowerShell, MadCap Flare',
      },
      {
        title: 'AI-assisted documentation reviews',
        description: 'Testing how GitHub Copilot can flag departures from a style guide for a writer to review.',
        href: '/docs/engineering/ai-documentation-review',
        detail: 'Case study · GitHub Copilot, style guides',
      },
      {
        title: 'Automating pre-release checks in MadCap Flare',
        description: 'Using Python to check whether internal comments and questions are excluded from publication.',
        href: '/docs/engineering/flare-task-automation',
        detail: 'Case study · Python, XML, release checks',
      },
    ],
  },
  {
    id: 'technical-documentation',
    title: 'Technical documentation',
    summary: 'Developer guides, tutorials, integrations, and product updates.',
    projects: [
      {
        title: 'Designing a developer onboarding guide',
        description: 'Working with senior PHP developers to turn environment setup into a guide for new team members.',
        href: '/docs/technical-writing/onboarding-case-study',
        detail: 'Case study · SME collaboration, prerequisites',
      },
      {
        title: 'Backend developer onboarding',
        description: 'Setting up a local development environment with PHP, Docker, and Azure DevOps repositories.',
        href: '/docs/Portfolio/Onboarding%20guide%20for%20backend%20developers',
        detail: 'Writing sample · Developer guide',
      },
      {
        title: 'Building a gamification experience',
        description: 'Using rewards, player statistics, events, and rules to build a streaming-platform scenario.',
        href: '/docs/Portfolio/Challenge%20your%20audience',
        detail: 'Writing sample · Scenario-based tutorial',
      },
      {
        title: 'Connecting Gmail using OAuth',
        description: 'Walking administrators through OAuth setup across Google Cloud and JesterCrow.',
        href: '/docs/Portfolio/Procedure_sample',
        detail: 'Archived writing sample · Integration guide',
      },
      {
        title: 'Product release notes',
        description: 'Explaining new functionality, enhancements, fixes, and known issues to administrators and support teams.',
        href: '/docs/Portfolio/Release%20notes',
        detail: 'Writing sample · Product documentation',
      },
    ],
  },
  {
    id: 'published-writing',
    title: 'Published writing',
    summary: 'Articles about software development, documentation, and engineering practices.',
    projects: publishedArticles,
  },
  {
    id: 'personal-projects',
    title: 'Personal projects',
    summary: 'Documentation tools and experiments I build on my own.',
    projects: [
      {
        title: 'Nenad Writes Docs',
        description: 'A Docusaurus portfolio and blog that I write in Markdown and maintain in Git.',
        href: 'https://github.com/NenadWritesDocs/docosaurus_nenad',
        detail: 'Source repository · Docusaurus, Markdown',
      },
    ],
  },
] satisfies {id: string; title: string; summary: string; projects: Project[]}[];

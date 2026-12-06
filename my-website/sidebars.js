// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  portfolioSidebar: [
    {type: 'link', label: 'Selected work', href: '/portfolio'},
    {
      type: 'category',
      label: 'Documentation engineering',
      items: [
        'engineering/documentation-migration',
        'engineering/release-notes-automation',
        'engineering/ai-documentation-review',
        'engineering/flare-task-automation',
      ],
    },
    {
      type: 'category',
      label: 'Technical documentation',
      items: [
        'technical-writing/onboarding-case-study',
        'technical-writing/developer-onboarding',
        'technical-writing/gamification-tutorial',
        'technical-writing/oauth-integration',
        'technical-writing/release-notes',
      ],
    },
    'published-writing/articles',
  ],
};

module.exports = sidebars;

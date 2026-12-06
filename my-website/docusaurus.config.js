// @ts-check

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: 'Nenad Writes Docs',
  tagline: 'Technical writing and documentation engineering',
  url: 'https://nenadwritesdocs.com',
  baseUrl: '/',
  organizationName: 'NenadWritesDocs',
  projectName: 'docosaurus_nenad',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.svg',
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Montserrat:wght@500;600;700&display=swap',
  ],
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          breadcrumbs: false,
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Nenad Writes Docs',
      items: [
        {to: '/portfolio', label: 'Portfolio', position: 'right'},
        {to: '/cv', label: 'CV', position: 'right'},
        {to: '/blog', label: 'Blog', position: 'right'},
        {href: 'mailto:nenadwritesdocs@proton.me', html: 'Contact', target: '_self', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {label: 'GitHub', href: 'https://github.com/NenadWritesDocs'},
        {label: 'LinkedIn', href: 'https://www.linkedin.com/in/nenad-pajovi%C4%87-127272159/'},
      ],
      copyright: '© Nenad Pajović · Built with <a href="https://docusaurus.io/">Docusaurus</a>',
    },
  },
};

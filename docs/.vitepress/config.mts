import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en',
  title: 'AeroStat',
  titleTemplate: ':title, AeroStat docs',
  description: 'Install, configure and run AeroStat, the self-hosted status page with uptime monitoring, incidents and maintenance.',
  cleanUrls: true,
  appearance: 'force-dark',
  scrollOffset: { selector: ['.bench-offset', '.VPNav'], padding: 24 },
  lastUpdated: true,
  sitemap: {
    hostname: 'https://aerostatus.nl',
  },
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#10121e' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Docs', link: '/docs/guide/introduction', activeMatch: '^/docs/(guide|features|reference)/' },
      {
        text: 'Compare',
        activeMatch: '^/docs/about/',
        items: [
          { text: 'Benchmarks', link: '/docs/about/benchmarks' },
          { text: 'AeroStat vs Uptime Kuma', link: '/docs/about/compare' },
          { text: 'AeroStat vs Gatus', link: '/docs/about/compare-gatus' },
          { text: 'AeroStat vs Kener', link: '/docs/about/compare-kener' },
          { text: 'AeroStat vs Statping-ng', link: '/docs/about/compare-statping' },
        ],
      },
      { text: 'Releases', link: 'https://github.com/Hampter-0/AeroStat/releases' },
    ],
    sidebar: {
      '/docs/': [
        {
          text: 'Getting started',
          items: [
            { text: 'Introduction', link: '/docs/guide/introduction' },
            { text: 'Installation', link: '/docs/guide/installation' },
            { text: 'Reverse proxy and HTTPS', link: '/docs/guide/reverse-proxy' },
            { text: 'Updating', link: '/docs/guide/updating' },
            { text: 'Configuration', link: '/docs/guide/configuration' },
          ],
        },
        {
          text: 'Using AeroStat',
          items: [
            { text: 'Monitoring', link: '/docs/features/monitoring' },
            { text: 'Incidents and maintenance', link: '/docs/features/incidents' },
            { text: 'Notifications', link: '/docs/features/notifications' },
            { text: 'Subscribers', link: '/docs/features/subscribers' },
            { text: 'Appearance and custom code', link: '/docs/features/appearance' },
            { text: 'Making a theme', link: '/docs/features/making-themes' },
            { text: 'Users, roles and admins', link: '/docs/features/users' },
            { text: 'Sign-in security', link: '/docs/features/sign-in' },
            { text: 'Backups', link: '/docs/features/backups' },
            { text: 'Status API and badges', link: '/docs/features/api' },
            { text: 'Prometheus and Grafana', link: '/docs/features/metrics' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Command line', link: '/docs/reference/cli' },
            { text: 'Troubleshooting', link: '/docs/reference/troubleshooting' },
            { text: 'Development', link: '/docs/reference/development' },
          ],
        },
        {
          text: 'About',
          items: [
            { text: 'Benchmarks', link: '/docs/about/benchmarks' },
            { text: 'AeroStat vs Uptime Kuma', link: '/docs/about/compare' },
            { text: 'AeroStat vs Gatus', link: '/docs/about/compare-gatus' },
            { text: 'AeroStat vs Kener', link: '/docs/about/compare-kener' },
            { text: 'AeroStat vs Statping-ng', link: '/docs/about/compare-statping' },
          { text: 'AeroStat vs Gatus', link: '/docs/about/compare-gatus' },
          { text: 'AeroStat vs Kener', link: '/docs/about/compare-kener' },
          { text: 'AeroStat vs Statping-ng', link: '/docs/about/compare-statping' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Hampter-0/AeroStat' },
      { icon: 'discord', link: 'https://discord.gg/45gRX62b77' },
    ],
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
    },
    editLink: {
      pattern: 'https://github.com/Hampter-0/aerostat-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: '© 2026 AeroStat',
    },
  },
})

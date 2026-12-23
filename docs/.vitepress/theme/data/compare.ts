export type Value = boolean | string

export type ToolId = 'kuma' | 'gatus' | 'kener' | 'statping'

export interface Row {
  label: string
  aerostatus: Value
  other: Partial<Record<ToolId, Value>>
}

export interface Group {
  title: string
  rows: Row[]
}

export const toolNames: Record<ToolId, string> = {
  kuma: 'Uptime Kuma',
  gatus: 'Gatus',
  kener: 'Kener',
  statping: 'Statping-ng',
}

export const summary: Row[] = [
  {
    label: 'Built for',
    aerostatus: 'Status pages',
    other: { kuma: 'Monitoring', gatus: 'Monitoring in code', kener: 'Status pages', statping: 'Status page and monitoring' },
  },
  {
    label: 'Language',
    aerostatus: 'Rust and Next.js',
    other: { kuma: 'Node.js and Vue', gatus: 'Go and Vue', kener: 'Node.js and SvelteKit', statping: 'Go and Vue' },
  },
  {
    label: 'Database',
    aerostatus: 'Postgres, with Redis',
    other: { kuma: 'SQLite or MariaDB', gatus: 'Memory, SQLite or Postgres', kener: 'SQLite, Postgres or MySQL, with Redis', statping: 'SQLite, MySQL or Postgres' },
  },
  {
    label: 'Set up in',
    aerostatus: 'Web panel',
    other: { kuma: 'Web panel', gatus: 'YAML file', kener: 'Web panel', statping: 'Web panel' },
  },
  {
    label: 'Users',
    aerostatus: 'Many, with roles',
    other: { kuma: 'One account', gatus: 'One login or OIDC', kener: 'Many, with roles', statping: 'Many, admin or not' },
  },
  {
    label: 'License',
    aerostatus: 'MIT',
    other: { kuma: 'MIT', gatus: 'Apache-2.0', kener: 'MIT', statping: 'GPL-3.0' },
  },
  {
    label: 'Price',
    aerostatus: 'Free',
    other: { kuma: 'Free', gatus: 'Free, paid hosting too', kener: 'Free', statping: 'Free' },
  },
  {
    label: 'Latest release',
    aerostatus: 'December 2026',
    other: { kuma: 'December 2026', gatus: 'October 2026', kener: 'November 2026', statping: 'June 2025' },
  },
  {
    label: 'Runs with Docker',
    aerostatus: true,
    other: { kuma: true, gatus: true, kener: true, statping: 'Image from 2021' },
  },
]

export const features: Group[] = [
  {
    title: 'Status page',
    rows: [
      { label: 'Public status page', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'More than one status page', aerostatus: true, other: { kuma: true, kener: true } },
      { label: 'Uptime bars per day', aerostatus: true, other: { kuma: 'Recent checks only', gatus: 'Recent checks only', kener: true, statping: true } },
      { label: 'Incidents with updates', aerostatus: 'Timeline and history', other: { kuma: 'One message each', gatus: 'Announcements only', kener: 'Timeline and history', statping: 'Per service, no history page' } },
      { label: 'Planned maintenance on the page', aerostatus: true, other: { kuma: true, gatus: 'Only mutes alerts', kener: true, statping: 'Messages with a time' } },
      { label: 'Link previews with the live status', aerostatus: true, other: { kuma: false, gatus: false, kener: 'One fixed image', statping: false } },
    ],
  },
  {
    title: 'Monitoring',
    rows: [
      { label: 'HTTP(S) with status code and keyword', aerostatus: true, other: { kuma: true, gatus: true, kener: 'Keyword through code', statping: true } },
      { label: 'TCP ports', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'DNS records', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Ping', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Docker containers', aerostatus: true, other: { kuma: true, gatus: false, kener: true, statping: false } },
      { label: 'Postgres, MySQL and Redis', aerostatus: true, other: { kuma: true, gatus: 'Port check only', kener: 'Postgres and MySQL', statping: false } },
      { label: 'Game servers', aerostatus: 'Minecraft and Source', other: { kuma: true, gatus: false, kener: true, statping: false } },
      { label: 'Mail servers', aerostatus: 'SMTP, IMAP and POP3', other: { kuma: 'SMTP', gatus: 'Certificate only', kener: false, statping: 'SMTP and IMAP' } },
      { label: 'Certificate expiry warning', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Slow response alerts', aerostatus: true, other: { kuma: false, gatus: true, kener: true, statping: false } },
    ],
  },
  {
    title: 'Notifications',
    rows: [
      { label: 'Discord', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Slack', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Your own webhook', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Email', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Your own wording per message', aerostatus: true, other: { kuma: 'Some channels', gatus: 'Webhook body only', kener: true, statping: true } },
      { label: 'Email settings per user', aerostatus: true, other: { kuma: false, gatus: false } },
    ],
  },
  {
    title: 'Team and sign-in',
    rows: [
      { label: 'More than one user', aerostatus: true, other: { kuma: false, gatus: false, kener: true, statping: true } },
      { label: 'Roles with permissions', aerostatus: true, other: { kuma: false, gatus: false, kener: true, statping: 'Admin or not' } },
      { label: 'Passkeys', aerostatus: true, other: { kuma: false, gatus: false, kener: false, statping: false } },
      { label: 'Two-factor sign-in', aerostatus: 'App or email', other: { kuma: 'App', gatus: 'Through OIDC', kener: false, statping: false } },
      { label: 'See and sign out sessions', aerostatus: true, other: { kuma: false } },
      { label: 'Activity log', aerostatus: true, other: { kuma: false, gatus: false, kener: false, statping: false } },
    ],
  },
  {
    title: 'Look',
    rows: [
      { label: 'Light and dark mode', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Ready-made themes', aerostatus: 'Three', other: { kuma: false, gatus: false, kener: false, statping: false } },
      { label: 'Your own colours', aerostatus: true, other: { kuma: false, gatus: false, kener: true, statping: 'SASS editor' } },
      { label: 'Your own code', aerostatus: 'CSS, HTML and JavaScript', other: { kuma: 'CSS', gatus: 'CSS', kener: 'CSS, footer and a JS file', statping: 'CSS and footer' } },
    ],
  },
  {
    title: 'API and data',
    rows: [
      { label: 'Public JSON status API', aerostatus: true, other: { kuma: true, gatus: true, kener: 'Needs an API key', statping: true } },
      { label: 'Status badges', aerostatus: true, other: { kuma: true, gatus: true, kener: true, statping: 'Through shields.io' } },
      { label: 'Backups in the panel', aerostatus: true, other: { kuma: 'Old export, no history', gatus: false, kener: false, statping: 'Settings export' } },
    ],
  },
]

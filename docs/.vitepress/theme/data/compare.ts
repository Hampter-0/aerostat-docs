export type Value = boolean | string

export type ToolId = 'kuma' | 'gatus' | 'kener' | 'statping'

export interface Row {
  label: string
  aerostat: Value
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
    aerostat: 'Status pages',
    other: { kuma: 'Monitoring', gatus: 'Monitoring in code', kener: 'Status pages', statping: 'Status page and monitoring' },
  },
  {
    label: 'Language',
    aerostat: 'Rust and Next.js',
    other: { kuma: 'Node.js and Vue', gatus: 'Go and Vue', kener: 'Node.js and SvelteKit', statping: 'Go and Vue' },
  },
  {
    label: 'Database',
    aerostat: 'Postgres, with Redis',
    other: { kuma: 'SQLite or MariaDB', gatus: 'Memory, SQLite or Postgres', kener: 'SQLite, Postgres or MySQL, with Redis', statping: 'SQLite, MySQL or Postgres' },
  },
  {
    label: 'Set up in',
    aerostat: 'Web panel',
    other: { kuma: 'Web panel', gatus: 'YAML file', kener: 'Web panel', statping: 'Web panel' },
  },
  {
    label: 'Users',
    aerostat: 'Many, with roles',
    other: { kuma: 'One account', gatus: 'One login or OIDC', kener: 'Many, with roles', statping: 'Many, admin or not' },
  },
  {
    label: 'License',
    aerostat: 'MIT',
    other: { kuma: 'MIT', gatus: 'Apache-2.0', kener: 'MIT', statping: 'GPL-3.0' },
  },
  {
    label: 'Price',
    aerostat: 'Free',
    other: { kuma: 'Free', gatus: 'Free, paid hosting too', kener: 'Free', statping: 'Free' },
  },
  {
    label: 'Latest release',
    aerostat: 'December 2026',
    other: { kuma: 'December 2026', gatus: 'October 2026', kener: 'November 2026', statping: 'June 2025' },
  },
  {
    label: 'Runs with Docker',
    aerostat: true,
    other: { kuma: true, gatus: true, kener: true, statping: 'Image from 2021' },
  },
]

export const features: Group[] = [
  {
    title: 'Status page',
    rows: [
      { label: 'Public status page', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'More than one status page', aerostat: true, other: { kuma: true, kener: true } },
      { label: 'Uptime bars per day', aerostat: true, other: { kuma: 'Recent checks only', gatus: 'Recent checks only', kener: true, statping: true } },
      { label: 'Incidents with updates', aerostat: 'Timeline and history', other: { kuma: 'One message each', gatus: 'Announcements only', kener: 'Timeline and history', statping: 'Per service, no history page' } },
      { label: 'Planned maintenance on the page', aerostat: true, other: { kuma: true, gatus: 'Only mutes alerts', kener: true, statping: 'Messages with a time' } },
      { label: 'Link previews with the live status', aerostat: true, other: { kuma: false, gatus: false, kener: 'One fixed image', statping: false } },
    ],
  },
  {
    title: 'Monitoring',
    rows: [
      { label: 'HTTP(S) with status code and keyword', aerostat: true, other: { kuma: true, gatus: true, kener: 'Keyword through code', statping: true } },
      { label: 'TCP ports', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'DNS records', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Ping', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Docker containers', aerostat: true, other: { kuma: true, gatus: false, kener: true, statping: false } },
      { label: 'Postgres, MySQL and Redis', aerostat: true, other: { kuma: true, gatus: 'Port check only', kener: 'Postgres and MySQL', statping: false } },
      { label: 'Game servers', aerostat: 'Minecraft and Source', other: { kuma: true, gatus: false, kener: true, statping: false } },
      { label: 'Mail servers', aerostat: 'SMTP, IMAP and POP3', other: { kuma: 'SMTP', gatus: 'Certificate only', kener: false, statping: 'SMTP and IMAP' } },
      { label: 'Certificate expiry warning', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Slow response alerts', aerostat: true, other: { kuma: false, gatus: true, kener: true, statping: false } },
    ],
  },
  {
    title: 'Notifications',
    rows: [
      { label: 'Discord', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Slack', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Your own webhook', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Email', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: true } },
      { label: 'Your own wording per message', aerostat: true, other: { kuma: 'Some channels', gatus: 'Webhook body only', kener: true, statping: true } },
      { label: 'Email settings per user', aerostat: true, other: { kuma: false, gatus: false } },
    ],
  },
  {
    title: 'Team and sign-in',
    rows: [
      { label: 'More than one user', aerostat: true, other: { kuma: false, gatus: false, kener: true, statping: true } },
      { label: 'Roles with permissions', aerostat: true, other: { kuma: false, gatus: false, kener: true, statping: 'Admin or not' } },
      { label: 'Passkeys', aerostat: true, other: { kuma: false, gatus: false, kener: false, statping: false } },
      { label: 'Two-factor sign-in', aerostat: 'App or email', other: { kuma: 'App', gatus: 'Through OIDC', kener: false, statping: false } },
      { label: 'See and sign out sessions', aerostat: true, other: { kuma: false } },
      { label: 'Activity log', aerostat: true, other: { kuma: false, gatus: false, kener: false, statping: false } },
    ],
  },
  {
    title: 'Look',
    rows: [
      { label: 'Light and dark mode', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: false } },
      { label: 'Ready-made themes', aerostat: 'Three', other: { kuma: false, gatus: false, kener: false, statping: false } },
      { label: 'Your own colours', aerostat: true, other: { kuma: false, gatus: false, kener: true, statping: 'SASS editor' } },
      { label: 'Your own code', aerostat: 'CSS, HTML and JavaScript', other: { kuma: 'CSS', gatus: 'CSS', kener: 'CSS, footer and a JS file', statping: 'CSS and footer' } },
    ],
  },
  {
    title: 'API and data',
    rows: [
      { label: 'Public JSON status API', aerostat: true, other: { kuma: true, gatus: true, kener: 'Needs an API key', statping: true } },
      { label: 'Status badges', aerostat: true, other: { kuma: true, gatus: true, kener: true, statping: 'Through shields.io' } },
      { label: 'Backups in the panel', aerostat: true, other: { kuma: 'Old export, no history', gatus: false, kener: false, statping: 'Settings export' } },
    ],
  },
]

<script setup lang="ts">
type Value = boolean | string

interface Row {
  label: string
  aerostat: Value
  kuma: Value
}

const props = defineProps<{ table: 'summary' | 'features' }>()

const summary: Row[] = [
  { label: 'Built for', aerostat: 'Status pages', kuma: 'Monitoring' },
  { label: 'Language', aerostat: 'Rust and Next.js', kuma: 'Node.js and Vue' },
  { label: 'Database', aerostat: 'Postgres, with Redis', kuma: 'SQLite or MariaDB' },
  { label: 'Users', aerostat: 'Many, with roles', kuma: 'One account' },
  { label: 'License', aerostat: 'MIT', kuma: 'MIT' },
  { label: 'Price', aerostat: 'Free', kuma: 'Free' },
  { label: 'Runs with Docker', aerostat: true, kuma: true },
]

const features: { title: string, rows: Row[] }[] = [
  {
    title: '',
    rows: [
      { label: 'Incidents with updates', aerostat: 'Timeline and history', kuma: 'One pinned message' },
      { label: 'Themes', aerostat: 'Six themes and code themes', kuma: 'Light and dark' },
      { label: 'Roles with permissions', aerostat: true, kuma: false },
      { label: 'Passkeys', aerostat: true, kuma: false },
      { label: 'Email settings per user', aerostat: true, kuma: false },
      { label: 'Backups in the panel', aerostat: true, kuma: false },
    ],
  },
]

let groups = features
if (props.table === 'summary') {
  groups = [{ title: '', rows: summary }]
}
</script>

<template>
  <div class="compare">
    <table>
      <thead>
        <tr>
          <th />
          <th>AeroStat</th>
          <th>Uptime Kuma</th>
        </tr>
      </thead>
      <tbody v-for="group in groups" :key="group.title">
        <tr v-if="group.title" class="group">
          <th colspan="3" scope="colgroup">{{ group.title }}</th>
        </tr>
        <tr v-for="row in group.rows" :key="row.label">
          <th scope="row">{{ row.label }}</th>
          <td v-for="(cell, index) in [row.aerostat, row.kuma]" :key="index">
            <svg v-if="cell === true" class="yes" viewBox="0 0 16 16" role="img" aria-label="Yes"><path d="m3 8.5 3.2 3.2L13 4.5" /></svg>
            <svg v-else-if="cell === false" class="no" viewBox="0 0 16 16" role="img" aria-label="No"><path d="m4 4 8 8M12 4l-8 8" /></svg>
            <template v-else>{{ cell }}</template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.compare {
  margin: 20px 0;
}

table {
  display: table !important;
  width: 100% !important;
  margin: 0 !important;
}

th,
td {
  padding: 10px 14px !important;
  text-align: left;
  vertical-align: middle;
  font-size: 15px;
}

thead th {
  background: var(--vp-c-bg-soft);
  font-weight: 600;
}

thead th:not(:first-child) {
  width: 27%;
}

tbody th {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

tbody tr {
  background: transparent !important;
}

.group th {
  padding-top: 16px !important;
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

td {
  color: var(--vp-c-text-1);
}

svg {
  width: 18px;
  height: 18px;
  display: block;
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.yes {
  stroke: #22c55e;
}

.no {
  stroke: var(--vp-c-text-3);
}
</style>

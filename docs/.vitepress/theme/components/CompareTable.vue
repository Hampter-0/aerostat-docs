<script setup lang="ts">
import { computed } from 'vue'
import { features, summary, toolNames } from '../data/compare'
import type { Group, ToolId } from '../data/compare'

const props = defineProps<{ table: 'summary' | 'features', tool: ToolId }>()

const name = computed(function () {
  return toolNames[props.tool]
})

const groups = computed(function () {
  let source: Group[] = features
  if (props.table === 'summary') {
    source = [{ title: '', rows: summary }]
  }
  return source
    .map(function (group) {
      const rows = group.rows
        .filter(function (row) {
          return row.other[props.tool] !== undefined
        })
        .map(function (row) {
          return { label: row.label, cells: [row.aerostatus, row.other[props.tool]] }
        })
      return { title: group.title, rows }
    })
    .filter(function (group) {
      return group.rows.length > 0
    })
})
</script>

<template>
  <div class="compare">
    <table>
      <thead>
        <tr>
          <th />
          <th>AeroStatus</th>
          <th>{{ name }}</th>
        </tr>
      </thead>
      <tbody v-for="group in groups" :key="group.title">
        <tr v-if="group.title" class="group">
          <th colspan="3" scope="colgroup">{{ group.title }}</th>
        </tr>
        <tr v-for="row in group.rows" :key="row.label">
          <th scope="row">{{ row.label }}</th>
          <td v-for="(cell, index) in row.cells" :key="index">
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
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

table {
  display: table !important;
  width: 100% !important;
  margin: 0 !important;
  border-style: hidden;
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

tbody:not(:last-child) tr:last-child > * {
  border-bottom: 1px solid var(--vp-c-divider) !important;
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

@media (max-width: 640px) {
  table {
    table-layout: fixed;
  }

  th,
  td {
    padding: 8px 10px !important;
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  thead th:not(:first-child) {
    width: 30%;
  }
}
</style>

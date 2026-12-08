<script setup lang="ts">
import { data, series } from './store'

function logo(key: string) {
  const found = series.find(function (item) { return item.key === key })
  if (found) {
    return found.logo
  }
  return ''
}

const tools = [
  { key: 'stack', name: 'AeroStat', version: data.versions.aerostat, detail: 'Rust backend, Next.js frontend, Postgres 17, Redis 7' },
  { key: 'kuma', name: 'Uptime Kuma', version: data.versions.uptime_kuma, detail: 'Node.js, SQLite, the 2-slim image' },
  { key: 'gatus', name: 'Gatus', version: data.versions.gatus, detail: 'Go, SQLite, set up in a YAML file' },
  { key: 'kener', name: 'Kener', version: data.versions.kener, detail: 'Node.js, SQLite, Redis 7' },
  { key: 'statping', name: 'Statping-ng', version: data.versions.statping_ng, detail: 'Go, SQLite, the newest Docker image' },
]

function color(key: string) {
  const found = series.find(function (item) { return item.key === key })
  if (found) {
    return found.color
  }
  return 'transparent'
}
</script>

<template>
  <div class="tools">
    <div v-for="tool in tools" :key="tool.key" class="tool">
      <span class="dot" :style="{ background: color(tool.key) }" />
      <img v-if="logo(tool.key)" :src="logo(tool.key)" alt="" class="logo" width="24" height="24" />
      <div class="text">
        <strong>{{ tool.name }}</strong>
        <span>{{ tool.detail }}</span>
      </div>
      <code>{{ tool.version }}</code>
    </div>
  </div>
  <div class="machine">
    <span class="machine-name">Test machine</span>
    <span>{{ data.machine.cpus }} CPU threads - {{ data.machine.memory_gb }} GB for Docker - {{ data.machine.os }} {{ data.machine.docker }} on WSL 2</span>
  </div>
</template>

<style scoped>
.tools {
  margin: 16px 0 12px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.tool {
  padding: 12px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.logo {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.text {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.text strong {
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
}

.text span {
  color: var(--vp-c-text-3);
  font-size: 12px;
}

code {
  margin-left: auto;
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.machine {
  padding: 12px 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}

.machine-name {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

@media (max-width: 640px) {
  .tools {
    grid-template-columns: 1fr;
  }
}
</style>

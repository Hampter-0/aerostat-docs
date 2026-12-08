import { reactive } from 'vue'
import results from '../data/benchmark.json'

export interface Series {
  key: string
  label: string
  note: string
  short: string
  color: string
  logo: string
}

export const series: Series[] = [
  { key: 'stack', label: 'AeroStat', note: '', short: 'AeroStat', color: '#56c7e4', logo: '/logo.svg' },
  { key: 'kuma', label: 'Uptime Kuma', note: '', short: 'Uptime Kuma', color: '#f59e0b', logo: '/logos/uptime-kuma.svg' },
  { key: 'gatus', label: 'Gatus', note: '', short: 'Gatus', color: '#a78bfa', logo: '/logos/gatus.svg' },
  { key: 'kener', label: 'Kener', note: '', short: 'Kener', color: '#f472b6', logo: '/logos/kener.svg' },
  { key: 'statping', label: 'Statping-ng', note: '', short: 'Statping-ng', color: '#94a3b8', logo: '' },
]

export const data: any = results

export const counts: number[] = [...new Set((data.load as any[]).map(function (row) { return row.monitors as number }))]

export const state = reactive({
  shown: { stack: true, kuma: true, gatus: true, kener: true, statping: true } as Record<string, boolean>,
  monitors: counts[counts.length - 1],
})

const TOOLS: Record<string, { tool: string, containers: string[] }> = {
  stack: { tool: 'aerostat', containers: ['aerostat-backend', 'aerostat-frontend', 'aerostat-postgres', 'aerostat-redis'] },
  kuma: { tool: 'kuma', containers: ['uptime-kuma'] },
  gatus: { tool: 'gatus', containers: ['gatus'] },
  kener: { tool: 'kener', containers: ['kener', 'kener-redis'] },
  statping: { tool: 'statping', containers: ['statping'] },
}

export function toggle(key: string) {
  const next = { ...state.shown }
  next[key] = !next[key]
  if (Object.values(next).some(Boolean)) {
    state.shown = next
  }
}

export function visible() {
  return series.filter(function (item) { return state.shown[item.key] })
}

function row(tool: string, monitors: number): any {
  return (data.load as any[]).find(function (item) { return item.tool === tool && item.monitors === monitors })
}

function sum(containers: Record<string, any>, names: string[], field: string) {
  let total = 0
  for (const name of names) {
    if (containers[name]) {
      total += containers[name][field]
    }
  }
  return total
}

export function value(key: string, monitors: number, metric: string): number | null {
  const setup = TOOLS[key]
  const found = row(setup.tool, monitors)
  if (!found) {
    return null
  }
  if (metric === 'ready') {
    return found.seconds_until_all_run
  }
  let field = 'mem_avg'
  if (metric === 'cpu') {
    field = 'cpu_avg'
  }
  return sum(found.containers, setup.containers, field)
}

export function format(metric: string, amount: number | null) {
  if (amount === null) {
    return '-'
  }
  if (metric === 'cpu') {
    return amount.toFixed(1) + '%'
  }
  if (metric === 'ready') {
    if (amount >= 120) {
      return Math.round(amount / 60) + ' min'
    }
    return Math.round(amount) + ' s'
  }
  return Math.round(amount) + ' MB'
}

export function name(item: Series) {
  if (item.note) {
    return item.label + ' (' + item.note + ')'
  }
  return item.label
}

export const metrics: Record<string, { title: string, unit: string, hint: string }> = {
  cpu: { title: 'Average CPU', unit: '%', hint: 'Lower is better. 100% is one CPU core.' },
  mem: { title: 'Average memory', unit: 'MB', hint: 'Lower is better. Memory as Docker reports it.' },
  ready: { title: 'Until every monitor runs', unit: 's', hint: 'Lower is better. From adding the monitors until each one has checked once.' },
}

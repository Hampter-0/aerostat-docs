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
]

export const data: any = results

export const counts: number[] = [...new Set((data.load as any[]).map(function (row) { return row.monitors as number }))]

export const state = reactive({
  shown: { stack: true, kuma: true } as Record<string, boolean>,
  monitors: counts[counts.length - 1],
})

const STACK = ['aerostat-backend', 'aerostat-frontend', 'aerostat-postgres', 'aerostat-redis']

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
  if (metric === 'ready') {
    let tool = 'aerostat'
    if (key === 'kuma') {
      tool = 'kuma'
    }
    return row(tool, monitors).seconds_until_all_run
  }
  let field = 'mem_avg'
  if (metric === 'cpu') {
    field = 'cpu_avg'
  }
  if (key === 'kuma') {
    return sum(row('kuma', monitors).containers, ['uptime-kuma'], field)
  }
  return sum(row('aerostat', monitors).containers, STACK, field)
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

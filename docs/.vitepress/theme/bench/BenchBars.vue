<script setup lang="ts">
import { computed, ref } from 'vue'
import { counts, format, metrics, name, series, value, visible } from './store'

const props = defineProps<{ metric: string, label: string }>()

const tip = ref<{ monitors: number, x: number, y: number } | null>(null)
const chart = ref<HTMLElement | null>(null)

const shownSeries = computed(function () {
  return visible().filter(function (item) { return value(item.key, counts[0], props.metric) !== null })
})

function niceMax(highest: number) {
  if (highest <= 0) {
    return 1
  }
  const magnitude = Math.pow(10, Math.floor(Math.log10(highest)))
  const steps = [1, 2, 2.5, 5, 10]
  for (const step of steps) {
    if (step * magnitude >= highest) {
      return step * magnitude
    }
  }
  return 10 * magnitude
}

const top = computed(function () {
  let highest = 0
  for (const monitors of counts) {
    for (const item of shownSeries.value) {
      const amount = value(item.key, monitors, props.metric)
      if (amount !== null) {
        highest = Math.max(highest, amount)
      }
    }
  }
  return niceMax(highest * 1.08)
})

const ticks = computed(function () {
  const list = []
  for (let i = 0; i <= 5; i++) {
    list.push((top.value / 5) * i)
  }
  return list
})

function tickLabel(amount: number) {
  if (props.metric === 'ready') {
    if (top.value >= 300) {
      return Math.round(amount / 60) + 'm'
    }
    return Math.round(amount) + 's'
  }
  if (amount < 10 && amount % 1 !== 0) {
    return amount.toFixed(1)
  }
  return String(Math.round(amount))
}

function width(amount: number | null) {
  if (amount === null) {
    return '0%'
  }
  return Math.max((amount / top.value) * 100, 0.4) + '%'
}

function move(event: MouseEvent, monitors: number) {
  if (!chart.value) {
    return
  }
  const box = chart.value.getBoundingClientRect()
  tip.value = { monitors: monitors, x: event.clientX - box.left + 16, y: event.clientY - box.top + 12 }
}

const unit = computed(function () {
  if (props.metric === 'ready') {
    return ''
  }
  return metrics[props.metric].unit
})
</script>

<template>
  <div class="panel">
    <div class="head">
      <span class="label">{{ label }}</span>
    </div>
    <p class="hint">↓ {{ metrics[metric].hint }}</p>
    <div ref="chart" class="chart" @mouseleave="tip = null">
      <div class="plot">
        <div class="grid" aria-hidden="true">
          <span v-for="tick in ticks" :key="tick" class="gridline" :style="{ left: (tick / top) * 100 + '%' }" />
        </div>
        <div
          v-for="monitors in counts"
          :key="monitors"
          :class="['group', { active: tip && tip.monitors === monitors }]"
          @mousemove="move($event, monitors)"
        >
          <span class="group-label">{{ monitors }} monitors</span>
          <div class="bars">
            <div v-for="item in shownSeries" :key="item.key" class="line">
              <span class="bar" :style="{ width: width(value(item.key, monitors, metric)), background: item.color }" />
              <span class="value">{{ format(metric, value(item.key, monitors, metric)) }}</span>
            </div>
          </div>
        </div>
        <div class="axis" aria-hidden="true">
          <span v-for="tick in ticks" :key="tick" :style="{ left: (tick / top) * 100 + '%' }">{{ tickLabel(tick) }}</span>
          <span class="unit">{{ unit }}</span>
        </div>
      </div>
      <div v-if="tip" class="tip" role="tooltip" :style="{ left: tip.x + 'px', top: tip.y + 'px' }">
        <strong>{{ tip.monitors }} monitors</strong>
        <div v-for="item in shownSeries" :key="item.key" class="tip-row">
          <span class="dot" :style="{ background: item.color }" />
          <span>{{ name(item) }}</span>
          <b>{{ format(metric, value(item.key, tip.monitors, metric)) }}</b>
        </div>
      </div>
    </div>
    <details class="as-table">
      <summary>View this chart's data as a table</summary>
      <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Monitors</th>
            <th v-for="item in series" :key="item.key">{{ name(item) }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="monitors in counts" :key="monitors">
            <td>{{ monitors }}</td>
            <td v-for="item in series" :key="item.key">{{ format(metric, value(item.key, monitors, metric)) }}</td>
          </tr>
        </tbody>
      </table>
      </div>
    </details>
  </div>
</template>

<style scoped>
.panel {
  margin: 16px 0 24px;
  padding: 18px 20px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.label {
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hint {
  margin: 6px 0 18px !important;
  color: var(--vp-c-text-3);
  font-size: 13px;
  line-height: 1.5;
}

.chart {
  position: relative;
}

.plot {
  position: relative;
  padding-left: 110px;
  padding-right: 56px;
}

.grid {
  position: absolute;
  top: 0;
  right: 56px;
  bottom: 26px;
  left: 110px;
  pointer-events: none;
}

.gridline {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--vp-c-divider);
  opacity: 0.6;
}

.group {
  position: relative;
  margin-left: -110px;
  margin-right: -56px;
  padding: 10px 56px 10px 110px;
  border-radius: 6px;
}

.group.active {
  background: rgba(255, 255, 255, 0.05);
}

.group-label {
  position: absolute;
  top: 50%;
  left: 0;
  width: 98px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  text-align: right;
  transform: translateY(-50%);
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.line {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 13px;
}

.bar {
  height: 13px;
  border-radius: 0 4px 4px 0;
}

.value {
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  white-space: nowrap;
}

.axis {
  position: relative;
  height: 26px;
  margin-top: 4px;
}

.axis span {
  position: absolute;
  top: 6px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  transform: translateX(-50%);
}

.axis .unit {
  top: -14px;
  right: -48px;
  left: auto !important;
  transform: none;
}

.tip {
  position: absolute;
  z-index: 5;
  min-width: 270px;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: #0b0d16;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  pointer-events: none;
}

.tip strong {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
}

.tip-row {
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.tip-row b {
  margin-left: auto;
  padding-left: 16px;
}

.dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.as-table {
  margin-top: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.as-table summary {
  padding: 10px 14px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  cursor: pointer;
}

.table-scroll {
  margin: 0 14px 14px;
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

.as-table table {
  display: table !important;
  width: 100%;
  margin: 0 !important;
  border-style: hidden;
}

.as-table th,
.as-table td {
  white-space: nowrap;
}

@media (max-width: 640px) {
  .plot {
    padding-left: 0;
    padding-right: 48px;
  }

  .grid {
    left: 0;
    right: 48px;
  }

  .group {
    margin-left: 0;
    margin-right: -48px;
    padding: 24px 48px 8px 0;
  }

  .group-label {
    top: 4px;
    width: auto;
    text-align: left;
    transform: none;
  }

  .tip {
    display: none;
  }
}
</style>

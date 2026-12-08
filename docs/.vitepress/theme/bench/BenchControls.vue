<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { counts, series, state, toggle } from './store'

const bar = ref<HTMLElement | null>(null)
const top = ref(64)
const offset = ref(0)
let observer: ResizeObserver | null = null

function stuckHeight(selector: string, needFixed: boolean) {
  const element = document.querySelector(selector) as HTMLElement | null
  if (!element) {
    return 0
  }
  const style = getComputedStyle(element)
  if (style.display === 'none') {
    return 0
  }
  if (needFixed && style.position !== 'fixed') {
    return 0
  }
  return element.getBoundingClientRect().height
}

function measure() {
  if (!bar.value) {
    return
  }
  const header = stuckHeight('.VPNav', true) + stuckHeight('.VPLocalNav', false)
  top.value = Math.max(0, Math.floor(header) - 2)
  offset.value = Math.ceil(header) + bar.value.offsetHeight
}

onMounted(function () {
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(document.body)
  if (bar.value) {
    observer.observe(bar.value)
  }
})

onBeforeUnmount(function () {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <span class="bench-offset" aria-hidden="true" :style="{ height: offset + 'px' }" />
  <div ref="bar" class="controls" :style="{ top: top + 'px' }">
    <div class="chips" role="group" aria-label="Show or hide a tool">
      <button
        v-for="item in series"
        :key="item.key"
        type="button"
        :class="['chip', { off: !state.shown[item.key] }]"
        :aria-pressed="state.shown[item.key]"
        @click="toggle(item.key)"
      >
        <span class="dot" :style="{ background: item.color }" />
        <img v-if="item.logo" :src="item.logo" alt="" class="logo" width="16" height="16" />
        {{ item.label }}<span v-if="item.note" class="chip-note">{{ item.note }}</span>
      </button>
    </div>
    <div class="row">
      <span class="muted">Click a tool to show or hide it. Dots match the bar colours.</span>
      <div class="segmented" role="group" aria-label="Number of monitors">
        <span class="seg-label">Monitors</span>
        <button
          v-for="count in counts"
          :key="count"
          type="button"
          :class="{ active: state.monitors === count }"
          :aria-pressed="state.monitors === count"
          @click="state.monitors = count"
        >
          {{ count }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bench-offset {
  position: fixed;
  top: 0;
  left: 0;
  width: 0;
  visibility: hidden;
  pointer-events: none;
}

.controls {
  position: sticky;
  z-index: 10;
  top: var(--vp-nav-height);
  margin: 0 -8px 24px;
  padding: 12px 8px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 6px 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  transition: opacity 120ms ease;
}

.chip:hover {
  border-color: var(--vp-c-text-3);
}

.chip.off {
  opacity: 0.4;
}

.chip-note {
  color: var(--vp-c-text-3);
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
}

.logo {
  width: 16px;
  height: 16px;
}

.dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.row {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.muted {
  color: var(--vp-c-text-3);
  font-size: 13px;
}

.segmented {
  padding: 2px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.seg-label {
  padding: 0 8px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.segmented button {
  padding: 3px 9px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
}

.segmented button.active {
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
}

@media (max-width: 640px) {
  .chip {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chip {
    transition: none;
  }
}
</style>

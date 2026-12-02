<script setup lang="ts">
import { computed } from 'vue'
import { format, metrics, state, value, visible } from './store'

const keys = ['cpu', 'mem', 'ready']

const cards = computed(function () {
  return keys.map(function (metric) {
    const list = visible()
      .map(function (item) { return { item: item, amount: value(item.key, state.monitors, metric) } })
      .filter(function (entry) { return entry.amount !== null })
      .sort(function (a, b) { return (a.amount as number) - (b.amount as number) })
    return { metric: metric, title: metrics[metric].title, list: list }
  })
})
</script>

<template>
  <div class="cards">
    <div v-for="card in cards" :key="card.metric" class="card">
      <span class="title">{{ card.title }} - {{ state.monitors }} monitors</span>
      <template v-if="card.list.length">
        <strong class="big" :style="{ color: card.list[0].item.color }">{{ format(card.metric, card.list[0].amount) }}</strong>
        <ul>
          <li v-for="entry in card.list" :key="entry.item.key">
            <span class="dot" :style="{ background: entry.item.color }" />
            <span class="num">{{ format(card.metric, entry.amount) }}</span>
            <span :class="['who', { lead: entry === card.list[0] }]">{{ entry.item.short }}</span>
          </li>
        </ul>
      </template>
      <span v-else class="muted">Not measured for the tools you picked.</span>
    </div>
  </div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 16px 0;
}

.card {
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.title {
  display: block;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.big {
  display: block;
  margin: 8px 0 10px;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;
}

ul {
  margin: 0 !important;
  padding: 0 !important;
  list-style: none;
}

li {
  margin: 4px 0 0 !important;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  line-height: 1.5;
}

.dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
}

.num {
  min-width: 58px;
}

.who {
  white-space: nowrap;
}

.lead {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.muted {
  display: block;
  margin-top: 10px;
  color: var(--vp-c-text-3);
  font-size: 13px;
}

@media (max-width: 760px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>

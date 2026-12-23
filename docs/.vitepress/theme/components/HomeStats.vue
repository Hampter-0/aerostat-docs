<script setup lang="ts">
const stats = [
  { value: '14', label: 'Check types, from websites and DNS to databases, mail and game servers', link: '' },
  { value: '1 core', label: 'And 1 GB of memory run the whole stack, Postgres and Redis included', link: '/docs/guide/installation#system-requirements' },
  { value: 'amd64 + arm64', label: 'One Docker command on any Linux server', link: '' },
  { value: '100%', label: 'Open source under the MIT license', link: '' },
]
</script>

<template>
  <section class="stats" aria-label="AeroStatus in numbers">
    <div v-for="stat in stats" :key="stat.value" class="stat">
      <strong>{{ stat.value }}</strong>
      <span>
        {{ stat.label }}
        <template v-if="stat.link"> - <a :href="stat.link">system requirements</a></template>
      </span>
    </div>
  </section>
</template>

<style scoped>
.stats {
  max-width: 1152px;
  margin: 0 auto;
  padding: 48px 24px 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  text-align: center;
}

.stat strong {
  display: block;
  color: var(--vp-c-brand-1);
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
}

.stat span {
  display: block;
  max-width: 280px;
  margin: 6px auto 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.5;
}

.stat a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.stat a:hover {
  text-decoration: underline;
}

@media (max-width: 960px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .stats {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>

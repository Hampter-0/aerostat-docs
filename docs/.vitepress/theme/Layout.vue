<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HomeStats from './components/HomeStats.vue'
import HomeShowcase from './components/HomeShowcase.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <Layout>
    <template #home-hero-after>
      <template v-if="frontmatter.landing">
        <HomeStats />
        <HomeShowcase />
      </template>
    </template>
    <template #home-features-before>
      <h2 v-if="frontmatter.landing" class="home-heading features-heading">Why AeroStatus?</h2>
    </template>
  </Layout>
</template>

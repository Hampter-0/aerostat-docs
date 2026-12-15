import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import HomeFaq from './components/HomeFaq.vue'
import AboutHero from './components/AboutHero.vue'
import CompareTable from './components/CompareTable.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeFaq', HomeFaq)
    app.component('AboutHero', AboutHero)
    app.component('CompareTable', CompareTable)
  },
} satisfies Theme

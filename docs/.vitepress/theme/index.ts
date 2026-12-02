import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import HomeFaq from './components/HomeFaq.vue'
import BenchControls from './bench/BenchControls.vue'
import BenchCards from './bench/BenchCards.vue'
import BenchBars from './bench/BenchBars.vue'
import BenchTools from './bench/BenchTools.vue'
import CompareTable from './components/CompareTable.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeFaq', HomeFaq)
    app.component('BenchControls', BenchControls)
    app.component('BenchCards', BenchCards)
    app.component('BenchBars', BenchBars)
    app.component('BenchTools', BenchTools)
    app.component('CompareTable', CompareTable)
  },
} satisfies Theme

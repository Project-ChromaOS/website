import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import HomeView from './components/HomeView.vue'
import HardwareStage from './components/HardwareStage.vue'
import PrismEmblem from './components/PrismEmblem.vue'
import ShowcaseGallery from './components/ShowcaseGallery.vue'
import CopyChip from './components/CopyChip.vue'
import ReleaseInfo from './components/ReleaseInfo.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeView', HomeView)
    app.component('HardwareStage', HardwareStage)
    app.component('PrismEmblem', PrismEmblem)
    app.component('ShowcaseGallery', ShowcaseGallery)
    app.component('CopyChip', CopyChip)
    app.component('ReleaseInfo', ReleaseInfo)
  }
} satisfies Theme

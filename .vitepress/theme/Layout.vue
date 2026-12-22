<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import NoticeBanner from './components/NoticeBanner.vue'
import PrismEmblem from './components/PrismEmblem.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <svg
        class="chroma-nav-mark"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M9 3h14l4 4v18l-4 4H9l-4-4V7l4-4Z" />
        <path d="M5.5 11.5 13 17" />
        <path d="M18 10 11 22l9-4-2-8Z" stroke-width="1.6" />
        <path d="M17.5 14 26.5 17.5M17.5 16.5 26 21.5M16 18.5 23.5 26" stroke-width="1.6" />
      </svg>
    </template>

    <template #home-hero-before>
      <NoticeBanner />
    </template>

    <template #home-hero-image>
      <PrismEmblem />
    </template>
  </Layout>
</template>

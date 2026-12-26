<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <svg
        class="chroma-nav-mark"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8.5 2.5h15L28 7v18l-4.5 4.5h-15L4 25V7l4.5-4.5Z"
          fill="var(--chroma-nav-logo-bg)"
          stroke="var(--chroma-nav-logo-stroke)"
          stroke-width="1.5"
        />
        <polygon points="4.8,8.8 13.6,14.8 12.2,17 4.8,11.6" fill="#f8fafc" opacity="0.92" />
        <polygon points="12.9,15.6 27.2,24.6 27.2,27.2 24.4,27.2 12.2,17.2" fill="#3b82f6" />
        <polygon points="13.4,14.8 27.2,21.4 27.2,24.7 12.9,15.8" fill="#10b981" />
        <polygon points="13.8,14.2 27.2,18.2 27.2,21.5 13.4,14.9" fill="#f59e0b" />
        <polygon points="14.2,13.6 27.2,15.2 27.2,18.3 13.8,14.3" fill="#ef4444" />
        <polygon
          points="19.5,7.2 13.2,13 9.2,22 15.6,19.4 21,13.4"
          fill="rgba(255,255,255,0.28)"
          stroke="rgba(255,255,255,0.72)"
          stroke-width="1"
          stroke-linejoin="round"
        />
      </svg>
    </template>
  </Layout>
</template>

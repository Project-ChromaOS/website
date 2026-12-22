<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
</script>

<template>
  <div class="chroma-notice-wrap">
    <aside class="chroma-notice-inner">
      <template v-if="isEn">
        <strong>ChromaOS 45 OOBE Released (v45-20261222)</strong>
        <p>
          Install any compatible UEFI for Xiaomi Pad 8 Pro (<code>piano</code>) first (such as
          <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>);
          if unsure how, send this repo to your AI Agent tool.
          <a href="/en/release">Release notes &amp; download</a>
        </p>
      </template>
      <template v-else>
        <strong>ChromaOS 45 OOBE 已发布（v45-20261222）</strong>
        <p>
          请先安装任意适用于小米平板 8 Pro（<code>piano</code>）的 UEFI（如
          <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>），不会安装可发送给你的 AI Agent 工具。
          <a href="/release">查看发布说明与下载</a>
        </p>
      </template>
    </aside>
  </div>
</template>

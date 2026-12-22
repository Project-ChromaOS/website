<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const tag = ref('v45-20261222')
const sizeText = ref('717.2 MiB')
const downloads = ref<number | null>(null)
const releaseUrl = ref('https://github.com/Project-ChromaOS/OS/releases/tag/v45-20261222')
const assetUrl = ref(
  'https://github.com/Project-ChromaOS/OS/releases/download/v45-20261222/chromaos-45-xiaomi-piano-oobe-20261222.tar.gz'
)
const liveLoaded = ref(false)

onMounted(async () => {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)
    const res = await fetch('https://api.github.com/repos/Project-ChromaOS/OS/releases/latest', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' }
    })
    clearTimeout(timeout)
    if (!res.ok) return
    const data = await res.json()
    if (data?.tag_name) tag.value = data.tag_name
    if (data?.html_url) releaseUrl.value = data.html_url
    const tar = Array.isArray(data?.assets)
      ? data.assets.find((a: any) => typeof a?.name === 'string' && a.name.endsWith('.tar.gz'))
      : null
    if (tar) {
      if (tar.browser_download_url) assetUrl.value = tar.browser_download_url
      if (typeof tar.size === 'number') {
        sizeText.value = `${(tar.size / (1024 * 1024)).toFixed(1)} MiB`
      }
      if (typeof tar.download_count === 'number') {
        downloads.value = tar.download_count
      }
      liveLoaded.value = true
    }
  } catch {
    // Graceful static fallback if GitHub API is unreachable or rate-limited
  }
})
</script>

<template>
  <div class="ri-box">
    <div class="ri-row">
      <div class="ri-meta">
        <span class="ri-tag">{{ tag }}</span>
        <span class="ri-size">{{ sizeText }}</span>
        <span v-if="liveLoaded && downloads !== null" class="ri-dl">
          {{ isEn ? `${downloads} ${downloads === 1 ? 'download' : 'downloads'} (GitHub live)` : `GitHub 实时下载：${downloads}` }}
        </span>
      </div>
      <div class="ri-actions">
        <a :href="assetUrl" class="ri-btn ri-btn-primary">
          {{ isEn ? 'Download Image' : '下载镜像 (.tar.gz)' }}
        </a>
        <a :href="releaseUrl" target="_blank" rel="noopener noreferrer" class="ri-btn">
          {{ isEn ? 'Release Page ↗' : 'Release 页面 ↗' }}
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ri-box {
  margin: 16px 0 20px;
  padding: 16px 20px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.ri-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.ri-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}

.ri-tag {
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.ri-size,
.ri-dl {
  color: var(--vp-c-text-2);
}

.ri-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ri-btn {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 18px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.ri-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.ri-btn-primary {
  background: var(--vp-button-brand-bg);
  border-color: transparent;
  color: #ffffff !important;
}

.ri-btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
}
</style>

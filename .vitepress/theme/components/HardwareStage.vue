<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'

interface StageItem {
  id: string
  src: string
  labelZh: string
  labelEn: string
  meta: string
  hudZh: string
  hudEn: string
  capZh: string
  capEn: string
  accent: string
}

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const items: StageItem[] = [
  {
    id: 'cp2077',
    src: '/assets/media/06-pc-cyberpunk-2077.jpg',
    labelZh: '赛博朋克 2077',
    labelEn: 'Cyberpunk 2077',
    meta: '38.3 FPS · -21.9W',
    hudZh: '实机 MangoHud · 38.3 FPS · Adreno 830 1100 MHz · -21.9W',
    hudEn: 'Live MangoHud · 38.3 FPS · Adreno 830 1100 MHz · -21.9W',
    capZh: '小米平板 8 Pro（SM8750）实机运行《赛博朋克 2077》：MangoHud 38.3 FPS，GPU 95% 1100 MHz，DDR 4224 MHz，-21.9W',
    capEn: 'Cyberpunk 2077 running locally on Xiaomi Pad 8 Pro (SM8750): MangoHud 38.3 FPS, GPU 95% 1100 MHz, DDR 4224 MHz, -21.9W',
    accent: '#2563eb'
  },
  {
    id: 'stellar',
    src: '/assets/media/08-pc-stellar-blade.jpg',
    labelZh: '剑星',
    labelEn: 'Stellar Blade',
    meta: '43.5 FPS · -23.2W',
    hudZh: '实机 MangoHud · 43.5 FPS · 1%L 33.1 · 23.0 ms · -23.2W',
    hudEn: 'Live MangoHud · 43.5 FPS · 1%L 33.1 · 23.0 ms · -23.2W',
    capZh: '小米平板 8 Pro（SM8750）实机运行《剑星》：MangoHud 43.5 FPS，1%L 33.1 FPS，23.0 ms，-23.2W',
    capEn: 'Stellar Blade running locally on Xiaomi Pad 8 Pro (SM8750): MangoHud 43.5 FPS, 1%L 33.1 FPS, 23.0 ms, -23.2W',
    accent: '#10b981'
  },
  {
    id: 're9',
    src: '/assets/media/07-pc-resident-evil-9.jpg',
    labelZh: '生化危机 9',
    labelEn: 'Resident Evil 9',
    meta: '37.9 FPS · -25.0W',
    hudZh: '实机 MangoHud · 37.9 FPS · 1%L 34.9 · 26.4 ms · -25.0W',
    hudEn: 'Live MangoHud · 37.9 FPS · 1%L 34.9 · 26.4 ms · -25.0W',
    capZh: '小米平板 8 Pro（SM8750）实机运行《生化危机 9》：MangoHud 37.9 FPS，1%L 34.9 FPS，26.4 ms，-25.0W',
    capEn: 'Resident Evil Requiem running locally on Xiaomi Pad 8 Pro (SM8750): MangoHud 37.9 FPS, 1%L 34.9 FPS, 26.4 ms, -25.0W',
    accent: '#f59e0b'
  },
  {
    id: 'desktop',
    src: '/assets/media/02-fydeos-desktop.jpg',
    labelZh: '原生桌面',
    labelEn: 'Native Desktop',
    meta: '3200×2136 · Dual-DSI',
    hudZh: '3200×2136 NT36532 双 DSI · Wi-Fi 7 · 蓝牙',
    hudEn: '3200×2136 NT36532 Dual-DSI · Wi-Fi 7 · Bluetooth',
    capZh: '小米平板 8 Pro（piano）原生桌面环境：3200×2136 双 DSI 屏幕直出、Wi-Fi 7 与蓝牙控制面板',
    capEn: 'Native desktop UI on Xiaomi Pad 8 Pro (piano): 3200×2136 dual-DSI display, Wi-Fi 7, and Bluetooth quick settings',
    accent: '#ef4444'
  },
  {
    id: 'bench',
    src: '/assets/media/05-gpu-furmark-vkmark.jpg',
    labelZh: 'GPU 基准',
    labelEn: 'GPU Bench',
    meta: 'vkmark 25,134',
    hudZh: 'Adreno 830 开源 Vulkan · vkmark 25,134 · FurMark 1080p 34.7–36 FPS',
    hudEn: 'Adreno 830 open Vulkan · vkmark 25,134 · FurMark 1080p 34.7–36 FPS',
    capZh: 'Adreno 830 开源 Mesa Turnip + drm/msm 实测：vkmark 25,134 / FurMark 2.11 (VK) 1080p 34.7–36 FPS',
    capEn: 'Adreno 830 open-source Mesa Turnip + drm/msm: vkmark 25,134 / FurMark 2.11 (VK) 1080p 34.7–36 FPS',
    accent: '#6366f1'
  }
]

const activeIdx = ref(0)
const lightboxIdx = ref<number | null>(null)

const activeItem = computed(() => items[activeIdx.value])
const lightboxItem = computed(() => (lightboxIdx.value !== null ? items[lightboxIdx.value] : null))

function selectTab(i: number) {
  activeIdx.value = i
}

function openLightbox(i: number) {
  lightboxIdx.value = i
}

function closeLightbox() {
  lightboxIdx.value = null
}

function stepLightbox(delta: number) {
  if (lightboxIdx.value === null) return
  lightboxIdx.value = (lightboxIdx.value + delta + items.length) % items.length
}

function onKey(e: KeyboardEvent) {
  if (lightboxIdx.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') stepLightbox(-1)
  if (e.key === 'ArrowRight') stepLightbox(1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="hs-wrap">
    <div class="hs-card">
      <div class="chroma-prism-bar" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>

      <button
        type="button"
        class="hs-viewport"
        :aria-label="isEn ? 'Expand screenshot' : '放大查看截图'"
        @click="openLightbox(activeIdx)"
      >
        <img
          :key="activeItem.src"
          :src="activeItem.src"
          :alt="isEn ? activeItem.capEn : activeItem.capZh"
          class="hs-image"
          loading="lazy"
        />
        <span class="hs-overlay-bottom" aria-hidden="true">
          <span class="hs-hud">
            <span class="hs-hud-dot" :style="{ background: activeItem.accent }"></span>
            <span>{{ isEn ? activeItem.hudEn : activeItem.hudZh }}</span>
          </span>
          <span class="hs-zoom">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
            </svg>
            <span>{{ isEn ? 'Expand' : '放大' }}</span>
          </span>
        </span>
      </button>

      <div class="hs-tabs" role="tablist" :aria-label="isEn ? 'Hardware preview tabs' : '实机画面切换'">
        <button
          v-for="(item, idx) in items"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="idx === activeIdx"
          :class="['hs-tab', { 'is-active': idx === activeIdx }]"
          :style="idx === activeIdx ? { '--tab-accent': item.accent } : undefined"
          @click="selectTab(idx)"
        >
          <strong>{{ isEn ? item.labelEn : item.labelZh }}</strong>
          <span>{{ item.meta }}</span>
        </button>
      </div>
    </div>

    <div class="hs-metrics">
      <div class="hs-metric">
        <div class="hs-metric-val">Linux 7.4-rc6</div>
        <div class="hs-metric-lbl">{{ isEn ? 'Near-mainline kernel & DTS' : '近主线内核与 SM8750 DTS' }}</div>
      </div>
      <div class="hs-metric">
        <div class="hs-metric-val">ChromaVK 27.0-34</div>
        <div class="hs-metric-lbl">{{ isEn ? 'Vulkan 1.4 · DXR 1.2 · PRISM K2' : 'Vulkan 1.4 · DXR 1.2 · PRISM K2' }}</div>
      </div>
      <div class="hs-metric">
        <div class="hs-metric-val">Prism K2 Flash-400K</div>
        <div class="hs-metric-lbl">{{ isEn ? '3.37–5.18 ms/f amortized · 2×2 HR' : '隔帧 3.37–5.18 ms · 2×2 子像素 HR' }}</div>
      </div>
      <div class="hs-metric">
        <div class="hs-metric-val">3200×2136</div>
        <div class="hs-metric-lbl">{{ isEn ? '144 Hz Dual-DSI + Iris VA-API' : '144 Hz 双 DSI + VA-API 硬解' }}</div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="lightboxItem"
        class="hs-lightbox"
        role="dialog"
        aria-modal="true"
        @click.self="closeLightbox"
      >
        <button type="button" class="hs-lb-btn hs-lb-close" :aria-label="isEn ? 'Close' : '关闭'" @click="closeLightbox">×</button>
        <button type="button" class="hs-lb-btn hs-lb-prev" :aria-label="isEn ? 'Previous' : '上一张'" @click="stepLightbox(-1)">‹</button>
        <img :src="lightboxItem.src" :alt="isEn ? lightboxItem.capEn : lightboxItem.capZh" />
        <button type="button" class="hs-lb-btn hs-lb-next" :aria-label="isEn ? 'Next' : '下一张'" @click="stepLightbox(1)">›</button>
        <p class="hs-lb-cap">{{ isEn ? lightboxItem.capEn : lightboxItem.capZh }}</p>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.hs-wrap {
  width: 100%;
}

.hs-card {
  border-radius: 16px;
  border: 1px solid var(--chroma-line-strong);
  background: var(--chroma-surface);
  overflow: hidden;
  box-shadow: var(--chroma-shadow-lg);
}

.chroma-prism-bar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 2.5px;
  width: 100%;
}
.chroma-prism-bar span:nth-child(1) { background: #2563eb; }
.chroma-prism-bar span:nth-child(2) { background: #10b981; }
.chroma-prism-bar span:nth-child(3) { background: #f59e0b; }
.chroma-prism-bar span:nth-child(4) { background: #ef4444; }

.hs-viewport {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 8.8;
  padding: 0;
  border: 0;
  background: #090b10;
  cursor: zoom-in;
  overflow: hidden;
}

.hs-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: hsFade 0.24s ease;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.hs-viewport:hover .hs-image {
  transform: scale(1.015);
}

@keyframes hsFade {
  from { opacity: 0.45; }
  to { opacity: 1; }
}

.hs-overlay-bottom {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
}

.hs-hud,
.hs-zoom {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 7px;
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f1f5f9;
  font-size: 12px;
  line-height: 1.3;
}

.hs-hud {
  font-family: var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
  max-width: calc(100% - 86px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hs-hud-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.hs-zoom {
  flex-shrink: 0;
  color: #e2e8f0;
}

.hs-tabs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid var(--chroma-line);
  background: var(--chroma-surface-soft);
}

.hs-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 13px 16px;
  border: 0;
  border-right: 1px solid var(--chroma-line);
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.16s ease;
  min-width: 0;
}

.hs-tab:last-child {
  border-right: 0;
}

.hs-tab::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
  transition: background-color 0.16s ease;
}

.hs-tab.is-active {
  background: var(--chroma-surface);
}

.hs-tab.is-active::before {
  background: var(--tab-accent, #2563eb);
}

.hs-tab:hover:not(.is-active) {
  background: var(--chroma-hover);
}

.hs-tab strong {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--chroma-ink-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.hs-tab.is-active strong {
  color: var(--chroma-ink);
}

.hs-tab span {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--chroma-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.hs-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: 22px;
  border-top: 1px solid var(--chroma-line);
  border-bottom: 1px solid var(--chroma-line);
}

.hs-metric {
  padding: 18px 18px;
  border-right: 1px solid var(--chroma-line);
}

.hs-metric:first-child {
  padding-left: 4px;
}

.hs-metric:last-child {
  border-right: 0;
}

.hs-metric-val {
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--chroma-ink);
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
}

.hs-metric-lbl {
  margin-top: 3px;
  font-size: 12.5px;
  color: var(--chroma-muted);
}

.hs-lightbox {
  position: fixed;
  inset: 0;
  z-index: 220;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 28px;
  background: rgba(9, 11, 16, 0.92);
  backdrop-filter: blur(8px);
}

.hs-lightbox img {
  max-width: min(92vw, 1320px);
  max-height: 78vh;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  object-fit: contain;
}

.hs-lb-cap {
  margin: 0;
  max-width: 820px;
  text-align: center;
  font-size: 14px;
  color: #e2e8f0;
  line-height: 1.55;
}

.hs-lb-btn {
  position: fixed;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(24, 27, 34, 0.88);
  color: #f8fafc;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.hs-lb-btn:hover {
  background: rgba(39, 44, 56, 0.96);
  border-color: rgba(255, 255, 255, 0.42);
}

.hs-lb-close { top: 20px; right: 20px; }
.hs-lb-prev { left: 20px; top: 50%; transform: translateY(-50%); }
.hs-lb-next { right: 20px; top: 50%; transform: translateY(-50%); }

@media (max-width: 960px) {
  .hs-tabs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .hs-tab:nth-child(3) {
    border-right: 0;
  }

  .hs-tab:nth-child(1),
  .hs-tab:nth-child(2),
  .hs-tab:nth-child(3) {
    border-bottom: 1px solid var(--chroma-line);
  }

  .hs-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hs-metric:nth-child(2) {
    border-right: 0;
  }

  .hs-metric:nth-child(3) {
    padding-left: 4px;
  }

  .hs-metric:nth-child(1),
  .hs-metric:nth-child(2) {
    border-bottom: 1px solid var(--chroma-line);
  }
}

@media (max-width: 640px) {
  .hs-viewport {
    aspect-ratio: 16 / 10;
  }

  .hs-zoom {
    display: none;
  }

  .hs-hud {
    max-width: 100%;
    font-size: 11px;
  }

  .hs-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hs-tab {
    padding: 11px 12px;
    border-right: 1px solid var(--chroma-line) !important;
    border-bottom: 1px solid var(--chroma-line) !important;
  }

  .hs-tab:nth-child(even) {
    border-right: 0 !important;
  }

  .hs-tab:last-child {
    grid-column: span 2;
    border-right: 0 !important;
    border-bottom: 0 !important;
  }

  .hs-metric {
    padding: 14px 10px;
  }

  .hs-metric-val {
    font-size: 1.05rem;
  }

  .hs-lb-prev { left: 10px; }
  .hs-lb-next { right: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .hs-image {
    animation: none;
    transition: none;
  }
}
</style>

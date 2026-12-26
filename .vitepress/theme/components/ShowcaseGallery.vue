<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useData } from 'vitepress'

interface Shot {
  src: string
  titleZh: string
  titleEn: string
  meta: string
  capZh: string
  capEn: string
}

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))

const shots: Shot[] = [
  {
    src: '/assets/media/06-pc-cyberpunk-2077.jpg',
    titleZh: '赛博朋克 2077',
    titleEn: 'Cyberpunk 2077',
    meta: '38.3 FPS',
    capZh: '小米平板 8 Pro 实机运行《赛博朋克 2077》（MangoHud 38.3 FPS，GPU 1100 MHz，-21.9W）',
    capEn: 'Cyberpunk 2077 on Xiaomi Pad 8 Pro (MangoHud 38.3 FPS, GPU 1100 MHz, -21.9W)'
  },
  {
    src: '/assets/media/08-pc-stellar-blade.jpg',
    titleZh: '剑星',
    titleEn: 'Stellar Blade',
    meta: '43.5 FPS',
    capZh: '小米平板 8 Pro 实机运行《剑星》（MangoHud 43.5 FPS，1%L 33.1 FPS，-23.2W）',
    capEn: 'Stellar Blade on Xiaomi Pad 8 Pro (MangoHud 43.5 FPS, 1%L 33.1 FPS, -23.2W)'
  },
  {
    src: '/assets/media/07-pc-resident-evil-9.jpg',
    titleZh: '生化危机 9',
    titleEn: 'Resident Evil 9',
    meta: '37.9 FPS',
    capZh: '小米平板 8 Pro 实机运行《生化危机 9》（MangoHud 37.9 FPS，1%L 34.9 FPS，-25.0W）',
    capEn: 'Resident Evil Requiem on Xiaomi Pad 8 Pro (MangoHud 37.9 FPS, 1%L 34.9 FPS, -25.0W)'
  },
  {
    src: '/assets/media/02-fydeos-desktop.jpg',
    titleZh: '原生桌面环境',
    titleEn: 'Native Desktop UI',
    meta: '3200×2136',
    capZh: '原生桌面环境：3200×2136 NT36532 双 DSI 屏幕直出、Wi-Fi 7 与蓝牙',
    capEn: 'Native desktop UI: 3200×2136 NT36532 dual-DSI display, Wi-Fi 7 & Bluetooth'
  },
  {
    src: '/assets/media/03-android-genshin.jpg',
    titleZh: 'Android 子系统',
    titleEn: 'Android Subsystem',
    meta: 'ARC++',
    capZh: 'Android 子系统（ARC++）：窗口化运行安卓应用与《原神》',
    capEn: 'Android subsystem (ARC++): windowed Android apps and Genshin Impact'
  },
  {
    src: '/assets/media/05-gpu-furmark-vkmark.jpg',
    titleZh: 'GPU 基准测试',
    titleEn: 'GPU Benchmarks',
    meta: 'vkmark 25,134',
    capZh: 'Adreno 830 开源 Mesa Turnip 基准：vkmark 25,134 / FurMark 2.11 (VK) 1080p 34.7–36 FPS',
    capEn: 'Adreno 830 open-source Mesa Turnip: vkmark 25,134 / FurMark 2.11 (VK) 1080p 34.7–36 FPS'
  }
]

const openIndex = ref<number | null>(null)
const current = computed(() => (openIndex.value !== null ? shots[openIndex.value] : null))

function open(i: number) {
  openIndex.value = i
}
function close() {
  openIndex.value = null
}
function step(delta: number) {
  if (openIndex.value === null) return
  openIndex.value = (openIndex.value + delta + shots.length) % shots.length
}
function onKey(e: KeyboardEvent) {
  if (openIndex.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="sg-grid">
    <figure v-for="(shot, i) in shots" :key="shot.src" class="sg-card" @click="open(i)">
      <div class="sg-img-wrap">
        <img :src="shot.src" :alt="isEn ? shot.titleEn : shot.titleZh" loading="lazy" />
        <span class="sg-zoom-chip" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </span>
      </div>
      <figcaption>
        <strong>{{ isEn ? shot.titleEn : shot.titleZh }}</strong>
        <span>{{ shot.meta }}</span>
      </figcaption>
    </figure>
  </div>

  <Teleport to="body">
    <div v-if="current" class="sg-modal" role="dialog" aria-modal="true" @click.self="close">
      <button type="button" class="sg-btn sg-close" :aria-label="isEn ? 'Close' : '关闭'" @click="close">×</button>
      <button type="button" class="sg-btn sg-prev" :aria-label="isEn ? 'Previous' : '上一张'" @click="step(-1)">‹</button>
      <img :src="current.src" :alt="isEn ? current.titleEn : current.titleZh" />
      <button type="button" class="sg-btn sg-next" :aria-label="isEn ? 'Next' : '下一张'" @click="step(1)">›</button>
      <p class="sg-cap">{{ isEn ? current.capEn : current.capZh }}</p>
    </div>
  </Teleport>
</template>

<style scoped>
.sg-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 18px 0 24px;
}

.sg-card {
  margin: 0;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--chroma-surface, var(--vp-c-bg-soft));
  box-shadow: var(--chroma-shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.04));
  cursor: zoom-in;
  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

.sg-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--chroma-shadow-md, 0 6px 20px rgba(15, 23, 42, 0.07));
  transform: translateY(-2px);
}

.sg-img-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: 7px;
  overflow: hidden;
  background: #0d0d10;
  margin-bottom: 8px;
}

.sg-img-wrap img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.sg-card:hover .sg-img-wrap img {
  transform: scale(1.03);
}

.sg-zoom-chip {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
  color: #f8fafc;
  opacity: 0;
  transition: opacity 0.18s ease;
}

.sg-card:hover .sg-zoom-chip {
  opacity: 1;
}

.sg-card figcaption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.sg-card figcaption strong {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.sg-card figcaption span {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.sg-modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 28px;
  background: rgba(9, 11, 16, 0.92);
  backdrop-filter: blur(8px);
}

.sg-modal img {
  max-width: min(92vw, 1280px);
  max-height: 78vh;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  object-fit: contain;
}

.sg-cap {
  margin: 0;
  max-width: 780px;
  text-align: center;
  font-size: 14px;
  color: #e2e8f0;
}

.sg-btn {
  position: fixed;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(24, 27, 34, 0.88);
  color: #f8fafc;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}

.sg-btn:hover {
  background: rgba(39, 44, 56, 0.96);
}

.sg-close { top: 20px; right: 20px; }
.sg-prev { left: 20px; top: 50%; transform: translateY(-50%); }
.sg-next { right: 20px; top: 50%; transform: translateY(-50%); }

@media (max-width: 640px) {
  .sg-grid {
    grid-template-columns: 1fr;
  }
}
</style>

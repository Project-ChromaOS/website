<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useData } from 'vitepress'
import PrismEmblem from './PrismEmblem.vue'
import HardwareStage from './HardwareStage.vue'
import CopyChip from './CopyChip.vue'

const { lang } = useData()
const isEn = computed(() => lang.value.startsWith('en'))
const prefix = computed(() => (isEn.value ? '/en' : ''))

const SHA256 = '43f203e30a1b35dc5e6922c687875797911a0bbb12e77ae2ee98bf402c756d30'
const QQ = '1092274657'

// Live GitHub release metadata (non-blocking, graceful fallback)
const relTag = ref('v45-20261222')
const relSize = ref('717.2 MiB')
const relDownloads = ref<number | null>(null)

onMounted(async () => {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 5000)
    const res = await fetch('https://api.github.com/repos/Project-ChromaOS/OS/releases/latest', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' }
    })
    clearTimeout(timer)
    if (!res.ok) return
    const data = await res.json()
    if (data?.tag_name) relTag.value = data.tag_name
    const tar = Array.isArray(data?.assets)
      ? data.assets.find((a: any) => typeof a?.name === 'string' && a.name.endsWith('.tar.gz'))
      : null
    if (tar) {
      if (typeof tar.size === 'number') {
        relSize.value = `${(tar.size / (1024 * 1024)).toFixed(1)} MiB`
      }
      if (typeof tar.download_count === 'number') {
        relDownloads.value = tar.download_count
      }
    }
  } catch {
    // Keep verified static metadata when offline or rate-limited
  }
})

// Copy QQ helper with inline checkmark feedback
const qqCopied = ref(false)
let qqTimer: ReturnType<typeof setTimeout> | null = null
async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
}

async function handleCopyQQ() {
  await copyText(QQ)
  qqCopied.value = true
  if (qqTimer) clearTimeout(qqTimer)
  qqTimer = setTimeout(() => {
    qqCopied.value = false
  }, 1800)
}

// Interactive Quick-Start terminal tabs
const activeTerm = ref<'flash' | 'os' | 'port'>('flash')
const termCopied = ref(false)
let termTimer: ReturnType<typeof setTimeout> | null = null

const termCommands = computed(() => ({
  flash: isEn.value
    ? `# 1. Verify archive integrity\nsha256sum -c SHA256SUMS.txt\n\n# 2. Extract preserving sparse blocks (-S) onto your linux partition\ntar -Sxzf chromaos-45-xiaomi-piano-oobe-20261222.tar.gz -C /mnt/linux\n\n# 3. Copy boot files to ESP (vfat) and clean up staging files\ncp -r /mnt/linux/esp/chromaos /mnt/esp/\nmkdir -p /mnt/esp/loader/entries\ncp /mnt/linux/esp/loader/entries/chromaos-piano.conf /mnt/esp/loader/entries/\nrm -rf /mnt/linux/esp /mnt/linux/SHA256SUMS.txt`
    : `# 1. 校验压缩包完整性\nsha256sum -c SHA256SUMS.txt\n\n# 2. 保留稀疏块 (-S) 解压到 linux 分区\ntar -Sxzf chromaos-45-xiaomi-piano-oobe-20261222.tar.gz -C /mnt/linux\n\n# 3. 复制引导文件到 ESP (vfat) 分区并清理临时文件\ncp -r /mnt/linux/esp/chromaos /mnt/esp/\nmkdir -p /mnt/esp/loader/entries\ncp /mnt/linux/esp/loader/entries/chromaos-piano.conf /mnt/esp/loader/entries/\nrm -rf /mnt/linux/esp /mnt/linux/SHA256SUMS.txt`,
  os: `git clone https://github.com/Project-ChromaOS/OS.git && cd OS\n./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=validate\n./build.sh BOARD=xiaomi-piano TASK=rpm\nsudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=rootfs\nsudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde MODE=loopback --gzip TASK=image\nsudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=verify`,
  port: `git clone https://github.com/Project-ChromaOS/build.git && cd build\n./compile.sh BOARD=xiaomi-piano TASK=sync\n./compile.sh BOARD=xiaomi-piano TASK=validate\nsudo ./compile.sh BOARD=xiaomi-piano TASK=image VMWARE=/path/to/chromiumos.vmdk MODE=loopback SIZE_GB=20\nsudo ./compile.sh BOARD=xiaomi-piano TASK=verify`
}))

async function handleCopyTerm() {
  await copyText(termCommands.value[activeTerm.value])
  termCopied.value = true
  if (termTimer) clearTimeout(termTimer)
  termTimer = setTimeout(() => {
    termCopied.value = false
  }, 1800)
}

const ecosystem = computed(() => [
  {
    name: 'OS',
    tag: 'Fedora 45',
    href: 'https://github.com/Project-ChromaOS/OS',
    desc: isEn.value
      ? 'Standalone aarch64 distro with dnf5, KDE Plasma 6 / GNOME Wayland, and OOBE releases.'
      : '独立 aarch64 发行版，含 dnf5、KDE Plasma 6 / GNOME Wayland 与 OOBE 镜像发布。'
  },
  {
    name: 'Mesa-Chromaos',
    tag: 'Vulkan 1.4 · K2',
    href: 'https://github.com/Project-ChromaOS/Mesa-Chromaos',
    desc: isEn.value
      ? 'ChromaVK Vulkan 1.4 driver (DXR 1.2, Mesh Shader, VK_CHROMA_prism K2 SR & 2×–4× FG) for Adreno 830.'
      : 'ChromaVK Vulkan 1.4 驱动（DXR 1.2 光追、Mesh Shader、VK_CHROMA_prism K2 超分与 2×–4× 插帧）。'
  },
  {
    name: 'Prism',
    tag: 'K2 Flash / Pro',
    href: 'https://github.com/Project-ChromaOS/Prism',
    desc: isEn.value
      ? 'Open-source PRISM K2 neural super-resolution weights (Flash-400K / Pro-600k), Hexagon V79 prismd, and tests.'
      : '开源 PRISM K2 神经网络超分权重（Flash-400K / Pro-600k）、Hexagon V79 NPU 守护进程与基准测试。'
  },
  {
    name: 'UEFI-ChromaOS',
    tag: 'EDK2 / Visor',
    href: 'https://github.com/Project-ChromaOS/UEFI-ChromaOS',
    desc: isEn.value
      ? 'Non-destructive Mu-Silicium UEFI + key selector + Visor dual-boot manager.'
      : '无损 Mu-Silicium UEFI + 按键 selector + Visor 双系统启动管理器。'
  },
  {
    name: 'linux-chromaos',
    tag: 'Linux 7.4-rc6',
    href: 'https://github.com/Project-ChromaOS/linux-chromaos',
    desc: isEn.value
      ? 'Near-mainline ARM64 kernel tree, SM8750 / piano DTS, and layered Kconfig fragments.'
      : '近主线 ARM64 内核树、SM8750 / piano 设备树与分层 Kconfig 配置。'
  },
  {
    name: 'Devices Wiki',
    tag: 'MediaWiki',
    href: 'https://code002.xyz/wiki/index.php/Devices',
    desc: isEn.value
      ? 'postmarketOS-style compatibility matrix. Sign in with GitHub to edit or add boards.'
      : '类 postmarketOS 协作设备总表，登录 GitHub 账号即可直接编辑与补充新设备。'
  }
])
</script>

<template>
  <div class="hv-root">
    <!-- Hero Area with subtle architectural backdrop -->
    <section class="hv-hero-band">
      <div class="hv-hero-bg" aria-hidden="true"></div>
      <div class="hv-container">
        <!-- Compact Release & UEFI Prerequisite Strip -->
        <div class="hv-announce-wrap">
          <a :href="`${prefix}/release`" class="hv-announce">
            <span class="hv-announce-dot" aria-hidden="true"></span>
            <span class="hv-announce-tag">{{ relTag }}</span>
            <span class="hv-announce-text">
              {{
                isEn
                  ? 'ChromaOS 45 OOBE out now — install piano UEFI first (or send the link to your AI Agent)'
                  : 'ChromaOS 45 OOBE 正式发布 — 请先安装适用于 piano 的 UEFI（不会安装可发给你的 AI Agent 工具）'
              }}
            </span>
            <span class="hv-announce-arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <!-- 2-Column Split Hero -->
        <div class="hv-hero-grid">
          <div class="hv-hero-copy">
            <h1 class="hv-title">
              {{ isEn ? 'Run Desktop Linux on Android ARM64 Hardware' : '在安卓 ARM64 硬件上运行桌面 Linux 系统' }}
            </h1>
            <p class="hv-tagline">
              {{
                isEn
                  ? 'Non-destructive Visor dual-boot and an open-source driver stack, paired with near-mainline Linux 7.4, Mesa ChromaVK 27.0, and signed Fedora 45 RPM updates.'
                  : '无损 Visor 双系统引导与开源驱动栈，配合近主线 Linux 7.4、Mesa ChromaVK 27.0 与签名 DNF 软件源，将小米平板 8 Pro 等设备打造为原生桌面工作站。'
              }}
            </p>

            <!-- 3x2 Uniform Icon-Pill Action Grid (translation-safe wrapping) -->
            <div class="hv-actions">
              <a :href="`${prefix}/release`" class="hv-pill hv-pill--primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 19h16" />
                </svg>
                <span>{{ isEn ? 'Download v45' : '下载 v45 镜像' }}</span>
              </a>

              <a :href="`${prefix}/guide/install`" class="hv-pill hv-pill--primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span>{{ isEn ? 'Build & Install' : '安装与构建' }}</span>
              </a>

              <a href="https://github.com/Project-ChromaOS" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a href="https://code002.xyz/wiki/index.php/Devices" class="hv-pill hv-pill--soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                </svg>
                <span>{{ isEn ? 'Devices Wiki' : '设备 Wiki' }}</span>
              </a>

              <a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                </svg>
                <span>{{ isEn ? 'DNF Mirror' : '软件源镜像' }}</span>
              </a>

              <button type="button" class="hv-pill hv-pill--soft" @click="handleCopyQQ">
                <svg v-if="qqCopied" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
                </svg>
                <span>
                  {{
                    qqCopied
                      ? isEn ? 'Copied!' : '已复制群号'
                      : isEn ? `QQ: ${QQ}` : `QQ 群：${QQ}`
                  }}
                </span>
              </button>
            </div>

            <!-- Live Release Meta Strip -->
            <div class="hv-rel-meta">
              <span class="hv-meta-item"><code>{{ relTag }}</code></span>
              <span class="hv-meta-sep" aria-hidden="true">·</span>
              <span class="hv-meta-item">{{ relSize }}</span>
              <template v-if="relDownloads !== null">
                <span class="hv-meta-sep" aria-hidden="true">·</span>
                <span class="hv-meta-item hv-meta-live">
                  <span class="hv-live-dot" aria-hidden="true"></span>
                  {{
                    isEn
                      ? `${relDownloads} ${relDownloads === 1 ? 'download' : 'downloads'}`
                      : `已下载 ${relDownloads} 次`
                  }}
                </span>
              </template>
              <span class="hv-meta-sep" aria-hidden="true">·</span>
              <span class="hv-meta-item hv-meta-sha">
                SHA256:
                <CopyChip
                  :value="SHA256"
                  label="43f203e3…756d30"
                  :copied-label="isEn ? 'Copied SHA256' : '已复制 SHA256'"
                />
              </span>
            </div>
          </div>

          <div class="hv-hero-visual">
            <PrismEmblem />
          </div>
        </div>
      </div>
    </section>

    <!-- Real Hardware Stage -->
    <section class="hv-section hv-container">
      <div class="hv-sec-head">
        <span class="hv-eyebrow" style="--eyebrow-color: #2563eb;">{{ isEn ? 'REAL HARDWARE' : '真机实拍' }}</span>
        <h2>{{ isEn ? 'Verified locally on Xiaomi Pad 8 Pro (SM8750)' : '小米平板 8 Pro（SM8750）本地实测画面' }}</h2>
        <p>
          {{
            isEn
              ? 'Zero cloud streaming. Native DRM/MSM, Mesa Turnip & ChromaVK, and Xwayland rendering on Snapdragon 8 Elite silicon.'
              : '非云电脑、非远程串流：全部运行于骁龙 8 至尊版真机本地，点击画面可放大查看并切换视角。'
          }}
        </p>
      </div>
      <HardwareStage />
    </section>

    <!-- Core Architecture Bento (2x2 clean cards) -->
    <section class="hv-section hv-container">
      <div class="hv-sec-head">
        <span class="hv-eyebrow" style="--eyebrow-color: #10b981;">{{ isEn ? 'ARCHITECTURE' : '核心架构' }}</span>
        <h2>{{ isEn ? 'Standalone distro meets modular portability layer' : '独立发行版与模块化移植层' }}</h2>
        <p>
          {{
            isEn
              ? 'Clean separation between userland packages, open-source SoC enablement, and non-destructive UEFI dual-boot.'
              : '将桌面发行版、开源 SoC 驱动堆栈与无损 UEFI 引导彻底解耦，兼顾日常可用性与跨设备复用。'
          }}
        </p>
      </div>

      <div class="hv-bento">
        <article class="hv-card" style="--card-accent: #2563eb;">
          <div class="hv-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /><path d="m3 18 9 5 9-5" />
            </svg>
          </div>
          <h3>{{ isEn ? 'ChromaOS 45 · Fedora 45 ARM64' : 'ChromaOS 45 · 独立 Fedora 45 ARM64 发行版' }}</h3>
          <p>
            {{
              isEn
                ? 'Bootstrapped from official Fedora 45 aarch64 repositories with dnf5. Includes GPU-accelerated chromaos-firstboot OOBE, KDE Plasma 6 / GNOME Wayland, and plasma-keyboard auto-popup.'
                : '基于官方 Fedora 45 aarch64 仓库与 dnf5 构建，内置 GPU 加速开机向导 chromaos-firstboot、KDE Plasma 6 / GNOME Wayland 与触屏自动唤起屏幕键盘。'
            }}
          </p>
          <div class="hv-chips">
            <span>dnf5</span>
            <span>KDE Plasma 6</span>
            <span>chromaos-firstboot</span>
            <span>repo.code002.xyz</span>
          </div>
        </article>

        <article class="hv-card" style="--card-accent: #10b981;">
          <div class="hv-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
              <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
            </svg>
          </div>
          <h3>{{ isEn ? 'Open Graphics, PRISM K2 & Video' : '全开源图形、PRISM K2 超分与硬解栈' }}</h3>
          <p>
            {{
              isEn
                ? 'No downstream kgsl-3d0 dependency. Ships Mesa ChromaVK 27.0.0-34 (DXR 1.2, Mesh Shader, VK_CHROMA_prism), open-source Prism K2 Flash-400K / Pro-600k neural SR & Track B 2×–4× frame generation, Chroma Gaming panel, and Iris VA-API.'
                : '摆脱下游闭源 kgsl-3d0 依赖，集成 Mesa ChromaVK 27.0.0-34（DXR 1.2 光追、Mesh Shader、VK_CHROMA_prism）、开源 Prism K2 Flash-400K / Pro-600k 神经网络超分与 Track B 2×–4× 帧生成、Chroma Gaming 面板与 Iris VA-API。'
            }}
          </p>
          <div class="hv-chips">
            <span>ChromaVK 27.0.0-34</span>
            <span>Prism K2 Flash-400K</span>
            <span>Track B 2×–4× FG</span>
            <span>Chroma Gaming</span>
          </div>
        </article>

        <article class="hv-card" style="--card-accent: #f59e0b;">
          <div class="hv-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <h3>{{ isEn ? 'Lossless Visor Dual-Boot' : '无损 Visor 双系统共存' }}</h3>
          <p>
            {{
              isEn
                ? 'Injects a key selector and Mu-Silicium UEFI into boot_a/boot_b without overwriting uefi_a or dtbo_a. Keep stock HyperOS untouched and pick your OS at boot.'
                : '基于 UEFI-ChromaOS（Mu-Silicium + 按键 selector），不修改原厂 uefi_a / dtbo_a 分区。完整保留原厂澎湃 OS，开机菜单自由切换。'
            }}
          </p>
          <div class="hv-chips">
            <span>UEFI-ChromaOS</span>
            <span>Mu-Silicium</span>
            <span>loopback / raw GPT</span>
          </div>
        </article>

        <article class="hv-card" style="--card-accent: #ef4444;">
          <div class="hv-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
            </svg>
          </div>
          <h3>{{ isEn ? 'pmOS-Style Wiki & Portability Layer' : 'pmOS 式协作设备 Wiki 与通用移植层' }}</h3>
          <p>
            {{
              isEn
                ? 'Edit device compatibility tables on our MediaWiki instance with GitHub OAuth login, or use build/ChromaOS and KVM-free cros-container to port new ARM64 boards.'
                : '在 /wiki/（MediaWiki + GitHub OAuth）协作维护设备适配矩阵；也可通过 build / ChromaOS 与无需 KVM 的 cros-container（Debian 13 容器）移植新机型。'
            }}
          </p>
          <div class="hv-chips">
            <span>/wiki/ (GitHub OAuth)</span>
            <span>cros-container</span>
            <span>device.yaml</span>
          </div>
        </article>
      </div>
    </section>

    <!-- Interactive Quick Start -->
    <section class="hv-section hv-container">
      <div class="hv-sec-head">
        <span class="hv-eyebrow" style="--eyebrow-color: #f59e0b;">{{ isEn ? 'QUICK START' : '快速上手' }}</span>
        <h2>{{ isEn ? 'Flash OOBE release or build from source' : '刷入预编译镜像或从源码构建' }}</h2>
      </div>

      <div class="hv-warn">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <p v-if="isEn">
          <strong>Prerequisite:</strong> Install any compatible UEFI for <strong>Xiaomi Pad 8 Pro (<code>piano</code>)</strong> first (e.g.
          <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>).
          If unsure how, send this site or repository link to your <strong>AI Agent</strong> tool for guided setup.
        </p>
        <p v-else>
          <strong>前置要求：</strong>请先安装任意适用于 <strong>Xiaomi Pad 8 Pro (<code>piano</code>)</strong> 的 UEFI（如
          <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>）。
          如果不会安装，请直接将本页面或仓库链接发送给你的 <strong>AI Agent</strong> 工具协助完成部署。
        </p>
      </div>

      <div class="hv-term">
        <div class="hv-term-bar">
          <div class="hv-term-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="activeTerm === 'flash'"
              :class="['hv-term-tab', { 'is-active': activeTerm === 'flash' }]"
              @click="activeTerm = 'flash'"
            >
              {{ isEn ? 'Flash v45 OOBE (TWRP)' : 'TWRP 刷入 v45 OOBE' }}
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTerm === 'os'"
              :class="['hv-term-tab', { 'is-active': activeTerm === 'os' }]"
              @click="activeTerm = 'os'"
            >
              {{ isEn ? 'Build ChromaOS 45' : '构建 ChromaOS 45' }}
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTerm === 'port'"
              :class="['hv-term-tab', { 'is-active': activeTerm === 'port' }]"
              @click="activeTerm = 'port'"
            >
              {{ isEn ? 'Portability Build' : '通用移植构建' }}
            </button>
          </div>
          <button type="button" class="hv-term-copy" @click="handleCopyTerm">
            {{ termCopied ? (isEn ? 'Copied' : '已复制') : (isEn ? 'Copy' : '复制') }}
          </button>
        </div>

        <pre class="hv-term-pre"><code>{{ termCommands[activeTerm] }}</code></pre>

        <div class="hv-term-foot">
          <template v-if="isEn">
            Default entry specifies <code>chroma.partlabel=linux</code>. Update <code>/loader/entries/chromaos-piano.conf</code> if you stage the image on <code>win_data</code> or <code>userdata</code>.
          </template>
          <template v-else>
            默认引导项使用 <code>chroma.partlabel=linux</code>；如将镜像放在 <code>win_data</code> 或 <code>userdata</code>，请同步修改 <code>/loader/entries/chromaos-piano.conf</code>。
          </template>
        </div>
      </div>
    </section>

    <!-- Ecosystem Directory -->
    <section class="hv-section hv-container">
      <div class="hv-sec-head hv-sec-head--row">
        <div>
          <span class="hv-eyebrow" style="--eyebrow-color: #2563eb;">{{ isEn ? 'ECOSYSTEM' : '生态仓库' }}</span>
          <h2>{{ isEn ? 'Open-source repositories & wiki' : '开源仓库与协作百科' }}</h2>
        </div>
        <a :href="`${prefix}/reference/repositories`" class="hv-link-more">
          {{ isEn ? 'View all repos & weights →' : '查看全部仓库与开源权重 →' }}
        </a>
      </div>

      <div class="hv-eco-grid">
        <a
          v-for="item in ecosystem"
          :key="item.name"
          :href="item.href"
          :target="item.href.startsWith('https://code002.xyz/wiki') ? undefined : '_blank'"
          :rel="item.href.startsWith('https://code002.xyz/wiki') ? undefined : 'noopener noreferrer'"
          class="hv-eco-card"
        >
          <div class="hv-eco-top">
            <span class="hv-eco-name">{{ item.name }}</span>
            <span class="hv-eco-tag">{{ item.tag }}</span>
          </div>
          <p>{{ item.desc }}</p>
          <span class="hv-eco-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <!-- Sponsors & Community Split -->
    <section class="hv-section hv-container hv-last-section">
      <div class="hv-dual">
        <div class="hv-panel hv-panel--sponsor">
          <div class="hv-panel-label">{{ isEn ? 'INFRASTRUCTURE SPONSOR' : '基础设施赞助' }}</div>
          <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer" class="hv-sponsor-name">
            Jtti <span aria-hidden="true">↗</span>
          </a>
          <p v-if="isEn">
            Special thanks to <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a> for generously sponsoring the Hong Kong cloud server powering ChromaOS 45's signed RPM / DNF mirror (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>), official website, and MediaWiki.
          </p>
          <p v-else>
            特别感谢 <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a> 慷慨赞助香港云服务器基础设施，为 ChromaOS 45 官方签名 RPM / DNF 软件源（<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>）、官网与设备 Wiki 提供稳定支持。
          </p>
          <div class="hv-panel-actions">
            <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft hv-pill--sm">
              {{ isEn ? 'Visit Jtti ↗' : '访问 Jtti ↗' }}
            </a>
            <a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft hv-pill--sm">
              repo.code002.xyz ↗
            </a>
          </div>
        </div>

        <div class="hv-panel">
          <div class="hv-panel-label">{{ isEn ? 'COMMUNITY & LICENSE' : '社区与合规许可' }}</div>
          <h3 class="hv-panel-title">{{ isEn ? 'Join porting & open-source discussion' : '加入社区与设备移植交流' }}</h3>
          <p v-if="isEn">
            Porting desktop Linux to another Snapdragon or ARM64 device? Join our QQ group or read the contribution guide. Code is licensed under <strong>MITNC-1.0</strong>; zero proprietary third-party OS images are stored or redistributed.
          </p>
          <p v-else>
            正在为其他骁龙 / ARM64 设备适配桌面 Linux？欢迎加群交流或查阅贡献指南。项目代码采用 <strong>MITNC-1.0</strong> 协议发布，不存储或二次分发任何专有第三方系统镜像。
          </p>
          <div class="hv-panel-actions">
            <button type="button" class="hv-pill hv-pill--primary hv-pill--sm" @click="handleCopyQQ">
              {{ qqCopied ? (isEn ? 'Copied!' : '已复制') : (isEn ? `Copy QQ: ${QQ}` : `复制 QQ：${QQ}`) }}
            </button>
            <a href="https://github.com/Project-ChromaOS/.github/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft hv-pill--sm">
              {{ isEn ? 'Contributing ↗' : '贡献指南 ↗' }}
            </a>
            <a href="https://github.com/Project-ChromaOS/website/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="hv-pill hv-pill--soft hv-pill--sm">
              MITNC-1.0 ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hv-root {
  color: var(--chroma-ink);
}

.hv-container {
  width: min(100% - 48px, 1180px);
  margin-inline: auto;
}

/* Hero Band with subtle architectural dot grid + radial wash */
.hv-hero-band {
  position: relative;
  overflow: hidden;
  padding: 28px 0 52px;
}

.hv-hero-bg {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(ellipse 70% 55% at 72% 38%, rgba(37, 99, 235, 0.08), transparent 70%),
    radial-gradient(ellipse 55% 45% at 24% 18%, rgba(16, 185, 129, 0.05), transparent 65%),
    radial-gradient(var(--chroma-dot) 1px, transparent 1px);
  background-size: auto, auto, 24px 24px;
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.35) 68%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.35) 68%, transparent 100%);
  pointer-events: none;
}

.hv-hero-band > .hv-container {
  position: relative;
}

/* Announcement Strip */
.hv-announce-wrap {
  margin-bottom: 42px;
}

.hv-announce {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
  max-width: 100%;
  padding: 7px 14px 7px 11px;
  border-radius: 999px;
  border: 1px solid rgba(37, 99, 235, 0.24);
  background: var(--chroma-surface);
  box-shadow: var(--chroma-shadow-sm);
  font-size: 13px;
  line-height: 1.4;
  color: var(--chroma-ink-2);
  text-decoration: none;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease;
}

.hv-announce:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--chroma-shadow-md);
  color: var(--chroma-ink);
}

.hv-announce-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18);
  flex-shrink: 0;
}

.hv-announce-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  padding-right: 9px;
  border-right: 1px solid var(--chroma-line-strong);
}

.hv-announce-arrow {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

/* Split Hero Grid */
.hv-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.82fr);
  align-items: center;
  gap: 52px;
}

.hv-hero-copy {
  min-width: 0;
}

.hv-title {
  margin: 0;
  font-size: clamp(2.25rem, 4.3vw, 3.55rem);
  font-weight: 760;
  line-height: 1.13;
  letter-spacing: -0.036em;
  color: var(--chroma-ink);
}

.hv-tagline {
  margin: 18px 0 0;
  max-width: 580px;
  font-size: clamp(1rem, 1.45vw, 1.14rem);
  line-height: 1.66;
  color: var(--chroma-ink-2);
}

/* Translation-safe 3x2 uniform pill button grid */
.hv-actions {
  margin-top: 28px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
  max-width: 600px;
}

.hv-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 42px;
  height: auto;
  padding: 9px 14px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  white-space: normal;
  word-break: keep-all;
  overflow-wrap: break-word;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease,
    box-shadow 0.16s ease, transform 0.16s ease;
}

.hv-pill svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.hv-pill--primary {
  background: var(--vp-button-brand-bg);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.24);
}

.hv-pill--primary:hover {
  background: var(--vp-button-brand-hover-bg);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.28);
}

.hv-pill--soft {
  background: var(--chroma-pill-bg);
  border-color: var(--chroma-line);
  color: var(--chroma-ink);
}

.hv-pill--soft:hover {
  background: var(--chroma-hover);
  border-color: var(--chroma-line-strong);
  transform: translateY(-1px);
}

.hv-pill--sm {
  min-height: 35px;
  padding: 6px 14px;
  font-size: 13px;
}

/* Live Release Meta Bar */
.hv-rel-meta {
  margin-top: 18px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 9px;
  font-size: 12.5px;
  color: var(--chroma-muted);
  font-variant-numeric: tabular-nums;
}

.hv-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.hv-meta-item code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 1px 6px;
  border-radius: 4px;
}

.hv-meta-live {
  color: var(--chroma-ink-2);
  font-weight: 500;
}

.hv-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
}

.hv-meta-sep {
  opacity: 0.45;
}

.hv-hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Sections */
.hv-section {
  padding: 58px 0 0;
}

.hv-last-section {
  padding-bottom: 72px;
}

.hv-sec-head {
  max-width: 680px;
  margin-bottom: 26px;
}

.hv-sec-head--row {
  max-width: none;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px 24px;
}

.hv-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--chroma-muted);
  margin-bottom: 8px;
}

.hv-eyebrow::before {
  content: '';
  width: 14px;
  height: 2px;
  border-radius: 1px;
  background: var(--eyebrow-color, #2563eb);
}

.hv-sec-head h2 {
  margin: 0;
  font-size: clamp(1.5rem, 2.6vw, 1.95rem);
  font-weight: 700;
  letter-spacing: -0.028em;
  line-height: 1.22;
  color: var(--chroma-ink);
}

.hv-sec-head p {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.62;
  color: var(--chroma-ink-2);
}

.hv-link-more {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.hv-link-more:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Bento 2x2 */
.hv-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.hv-card {
  position: relative;
  padding: 26px;
  border-radius: 14px;
  border: 1px solid var(--chroma-line);
  background: var(--chroma-surface);
  box-shadow: var(--chroma-shadow-sm);
  overflow: hidden;
  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

.hv-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 68px;
  height: 2.5px;
  background: var(--card-accent, #2563eb);
}

.hv-card:hover {
  border-color: var(--chroma-line-strong);
  box-shadow: var(--chroma-shadow-md);
  transform: translateY(-2px);
}

.hv-card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 9px;
  border: 1px solid var(--chroma-line);
  background: var(--chroma-surface-soft);
  color: var(--card-accent, #2563eb);
  margin-bottom: 16px;
}

.hv-card-icon svg {
  width: 19px;
  height: 19px;
}

.hv-card h3 {
  margin: 0 0 8px;
  font-size: 1.08rem;
  font-weight: 660;
  letter-spacing: -0.02em;
  color: var(--chroma-ink);
}

.hv-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.66;
  color: var(--chroma-ink-2);
}

.hv-chips {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.hv-chips span {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--chroma-ink-2);
  padding: 3px 8px;
  border-radius: 5px;
  border: 1px solid var(--chroma-line);
  background: var(--chroma-surface-soft);
}

/* Warning Callout */
.hv-warn {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  margin-bottom: 16px;
  padding: 13px 16px;
  border-radius: 10px;
  border: 1px solid rgba(217, 119, 6, 0.3);
  border-left: 3px solid #f59e0b;
  background: rgba(245, 158, 11, 0.08);
  color: var(--chroma-warn-ink);
  font-size: 13.5px;
  line-height: 1.6;
}

.hv-warn svg {
  margin-top: 2px;
  flex-shrink: 0;
  color: #d97706;
}

.hv-warn p {
  margin: 0;
}

.hv-warn code {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(217, 119, 6, 0.14);
}

.hv-warn a {
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Quick-Start Terminal Card */
.hv-term {
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.18);
  background: #0f131b;
  color: #e2e8f0;
  overflow: hidden;
  box-shadow: var(--chroma-shadow-lg);
}

:global(html.dark) .hv-term {
  border-color: rgba(255, 255, 255, 0.12);
  background: #0b0e14;
}

.hv-term-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 12px 0 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: #161b26;
  overflow-x: auto;
}

.hv-term-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
}

.hv-term-tab {
  position: relative;
  height: 44px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  font-size: 13px;
  font-weight: 500;
  color: #94a3b8;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.hv-term-tab:hover {
  color: #e2e8f0;
}

.hv-term-tab.is-active {
  color: #ffffff;
  font-weight: 600;
}

.hv-term-tab.is-active::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 0;
  height: 2px;
  background: #60a5fa;
}

.hv-term-copy {
  flex-shrink: 0;
  height: 28px;
  padding: 0 11px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.hv-term-copy:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.28);
}

.hv-term-pre {
  margin: 0;
  padding: 20px 22px;
  overflow-x: auto;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.72;
  color: #f1f5f9;
}

.hv-term-pre code {
  font-family: inherit;
  color: inherit;
  background: transparent;
  padding: 0;
}

.hv-term-foot {
  padding: 11px 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  background: #131722;
  font-size: 12.5px;
  color: #94a3b8;
}

.hv-term-foot code {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.08);
  padding: 1px 5px;
  border-radius: 4px;
}

/* Ecosystem Directory Grid */
.hv-eco-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;
}

.hv-eco-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 20px 20px;
  border-radius: 12px;
  border: 1px solid var(--chroma-line);
  background: var(--chroma-surface);
  box-shadow: var(--chroma-shadow-sm);
  text-decoration: none;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.hv-eco-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--chroma-shadow-md);
  transform: translateY(-2px);
}

.hv-eco-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.hv-eco-name {
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  font-weight: 650;
  color: var(--chroma-ink);
}

.hv-eco-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--chroma-muted);
  background: var(--chroma-surface-soft);
  border: 1px solid var(--chroma-line);
  padding: 1px 7px;
  border-radius: 4px;
  white-space: nowrap;
}

.hv-eco-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.56;
  color: var(--chroma-ink-2);
  padding-right: 16px;
}

.hv-eco-arrow {
  position: absolute;
  right: 16px;
  bottom: 14px;
  font-size: 13px;
  color: var(--chroma-muted);
  transition: color 0.16s ease, transform 0.16s ease;
}

.hv-eco-card:hover .hv-eco-arrow {
  color: var(--vp-c-brand-1);
  transform: translate(2px, -2px);
}

/* Sponsors + Community Split */
.hv-dual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.hv-panel {
  display: flex;
  flex-direction: column;
  padding: 26px 28px;
  border-radius: 14px;
  border: 1px solid var(--chroma-line);
  background: var(--chroma-surface-soft);
}

.hv-panel--sponsor {
  background: var(--chroma-surface);
  box-shadow: var(--chroma-shadow-sm);
}

.hv-panel-label {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--chroma-muted);
  margin-bottom: 8px;
}

.hv-sponsor-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1.4rem;
  font-weight: 760;
  letter-spacing: -0.025em;
  color: var(--chroma-ink);
  text-decoration: none;
  margin-bottom: 6px;
  width: fit-content;
}

.hv-sponsor-name:hover {
  color: var(--vp-c-brand-1);
}

.hv-panel-title {
  margin: 0 0 6px;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--chroma-ink);
}

.hv-panel p {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--chroma-ink-2);
}

.hv-panel p a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.hv-panel-actions {
  margin-top: auto;
  padding-top: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

/* Responsive */
@media (max-width: 960px) {
  .hv-hero-band {
    padding: 20px 0 40px;
  }

  .hv-announce-wrap {
    margin-bottom: 28px;
    text-align: center;
  }

  .hv-announce {
    border-radius: 14px;
    justify-content: center;
    text-align: left;
  }

  .hv-hero-grid {
    grid-template-columns: 1fr;
    gap: 32px;
    text-align: center;
  }

  .hv-hero-visual {
    order: -1;
  }

  .hv-tagline {
    margin-inline: auto;
  }

  .hv-actions {
    margin-inline: auto;
  }

  .hv-rel-meta {
    justify-content: center;
  }

  .hv-bento,
  .hv-dual {
    grid-template-columns: 1fr;
  }

  .hv-eco-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hv-container {
    width: min(100% - 32px, 1180px);
  }

  .hv-actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hv-eco-grid {
    grid-template-columns: 1fr;
  }

  .hv-section {
    padding-top: 44px;
  }

  .hv-card,
  .hv-panel {
    padding: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hv-pill,
  .hv-card,
  .hv-eco-card,
  .hv-eco-arrow {
    transition: none;
  }
}
</style>

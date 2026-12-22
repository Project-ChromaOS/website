(() => {
  const i18n = {
    en: {
      brandTag: "Bare-Metal Portability Layer",
      navFeatures: "Features",
      navArch: "Architecture",
      navShowcase: "Showcase",
      navHardware: "Hardware",
      navRepos: "Repositories",
      navQuick: "Quick Start",
      navDocs: "Docs ↗",
      heroBadge: "ARM64 Bare-Metal Portability Layer · Qualcomm SM8750 Reference",
      heroTitle: 'Run Desktop OS<br /><span class="gradient-text">Bare-Metal on Android Silicon</span>',
      heroLead:
        "Project ChromaOS decouples upstream desktop payloads from mobile hardware bring-up. Without touching <code>uefi_a / dtbo_a</code>, boot via non-destructive <strong>Visor dual-boot</strong>, near-mainline <strong>Linux 7.4</strong>, and a KVM-free <strong>Vulkan / Xwayland</strong> container to run Desktop, Linux (Steam / Proton ARM64), and Android apps side-by-side.",
      ctaBuild: "Quick Start",
      ctaDocs: "Porting Handbook",
      ctaQQ: "QQ Group: 1092274657",
      mKernel: "Mainline Kernel & DTS",
      mGpu: "drm/msm + Mesa Turnip",
      mThree: "Windows / Linux / Android",
      mBoot: "Lossless Dual-Boot",
      heroCap: "Xiaomi Pad 8 Pro (piano / SM8750) Real Hardware",
      noticeTitle: "Project Positioning & Compliance",
      noticeBody:
        "Project ChromaOS is an independent open-source hardware enablement layer and modular multi-device builder — <strong>not a modified OS derivative, and our repositories distribute zero proprietary OS images</strong>. Bring your own open-source target (e.g., <strong>openFyde</strong>, official unmodified <strong>VMware ARM64</strong> image, or mainline Linux rootfs) to assemble a verified bare-metal release locally.",
      secPillarsTag: "CORE DESIGN",
      secPillarsTitle: "Why Project ChromaOS",
      secPillarsSub:
        "Decouple hundreds of gigabytes of OS userland from per-device enablement so porting focuses cleanly on kernel, firmware, and board configs.",
      p1Title: "Zero Source Rebuilds",
      p1Body:
        "No need to recompile ChromiumOS/openFyde per device. Surgical runtime ELF and ARC++ patchers (<code>patchers.py</code>) adapt standard images cleanly.",
      p2Title: "Lossless Visor Dual-Boot",
      p2Body:
        "Injects a key <code>selector</code> and <code>Mu-Silicium UEFI</code> into <code>boot_a/boot_b</code> without overwriting <code>uefi_a/dtbo_a</code>, keeping stock HyperOS intact.",
      p3Title: "KVM-Free Native Linux",
      p3Body:
        "<code>cros-container</code> uses Linux namespaces (<code>unshare + pivot_root</code>) to run Debian 13 with direct Vulkan and Wayland on devices lacking KVM.",
      p4Title: "Modular Board Layout",
      p4Body:
        "Declarative <code>device.yaml</code>, layered Kconfig fragments, shared SoC GPU profiles, and deduplicated <code>firmware</code> sets.",
      secArchTitle: "Layered Build & Boot Pipeline",
      secArchSub:
        "<code>build/compile.sh</code> orchestrates six modular layers to generate flashable <code>ESP + loopback / raw GPT</code> outputs.",
      aUefi: "Mu-Silicium + key selector + Visor boot manager",
      aKernel: "Near-mainline Linux 7.4-rc6 ARM64 kernel, DTS & configs",
      aFw: "Deduplicated firmware pools, ALSA UCM2 & touch daemon",
      aCore: "Static initramfs, runtime patchers & Mesa Turnip overlay",
      aCc: "Debian 13 + Xwayland + Proton ARM64 GPU acceleration",
      secShowTag: "VERIFIED ON REAL HARDWARE",
      secShowTitle: "Xiaomi Pad 8 Pro Real-Device Showcase",
      secShowSub:
        "Zero cloud streaming: everything renders natively on Snapdragon 8 Elite hardware. Click any image to inspect full size.",
      g1Title: "Native Desktop Output",
      g1Desc: "3200×2136 NT36532 display, Wi-Fi 7 & Bluetooth",
      g2Title: "Android Subsystem",
      g2Desc: "Windowed Android apps & Genshin Impact inside desktop",
      g3Title: "Native Linux + Steam",
      g3Desc: "Host DRM/Vulkan passthrough with xwayland-run",
      g4Title: "Adreno 830 Benchmarks",
      g4Desc: "Open-source Turnip running FurMark VK & vkmark",
      g5Title: "Cyberpunk 2077",
      g5Desc: "Local Proton ARM64 + Turnip rendering on tablet",
      g6Title: "Resident Evil Requiem",
      g6Desc: "30+ FPS gameplay with gamepad support",
      g7Title: "Stellar Blade",
      g7Desc: "40+ FPS native scaling via isolated Xwayland",
      secHwTitle: "Reference Hardware Matrix: Xiaomi Pad 8 Pro (<code>piano</code>)",
      secHwSub:
        "Built entirely on near-mainline Linux 7.4-rc6 and open-source graphics without downstream <code>kgsl-3d0</code>.",
      thSub: "Subsystem",
      thChip: "Hardware / IC",
      thDrv: "Kernel Driver & Stack",
      thNote: "Notes",
      hwSoc: "8-core ARM64 with built-in UFS boot",
      hwGpu: "Shared via <code>soc/qcom-adreno</code> profile",
      hwDispCol: "<strong>Display &amp; Touch</strong>",
      hwDisp: "3200×2136 dual-DSI + userspace <code>uinput</code> touch",
      hwWifi: "Managed in <code>Project-ChromaOS/firmware</code>",
      hwAudCol: "<strong>Audio &amp; VPU</strong>",
      hwAud: "Quad-speaker ALSA UCM2 &amp; hardware video decode",
      hwPeriCol: "<strong>Peripherals</strong>",
      hwPeri: "Tablet mode switch, magnetic pen dock &amp; dual fuel gauge",
      secRepoTitle: "Open-Source Repositories",
      secRepoSub:
        "Modular repositories under <code>github.com/Project-ChromaOS</code> with automated CI verification.",
      rBuild: "Unified multi-device meta-builder (<code>./compile.sh</code>) & Docker workspace.",
      rCore: "Universal static <code>initramfs</code>, dynamic patchers & image verifier.",
      rUefi: "Non-destructive <code>Mu-Silicium</code> + <code>selector</code> + Visor boot package.",
      rKernel: "Near-mainline Linux 7.4-rc6 kernel tree, DTS & layered Kconfigs.",
      rFw: "Deduplicated shared wireless, SoC & board <code>/lib/firmware</code> sets.",
      rCc: "KVM-free Debian 13 container daemon with <code>xwayland-run</code>.",
      rPiano: "Reference BSP & bring-up configs for Xiaomi Pad 8 Pro.",
      rDocs: "Architecture handbook, porting guide & troubleshooting (EN / ZH).",
      secQuickTitle: "Build & Verify in One Command",
      secQuickSub:
        "Sync all repositories, validate board assets, and build a verified image inside Ubuntu / Debian / WSL2.",
      copyBtn: "Copy",
      commTitle: "Join Community & Device Porting",
      commDesc:
        "Porting ChromaOS to another Snapdragon or ARM64 Android device, or debugging kernel/DRM/UEFI bring-up? Join the QQ group or open an issue on GitHub.",
      commBtn: "Copy QQ Group: 1092274657",
      commContrib: "Contribution & New Device Guide",
      footerNote:
        "Open-source bare-metal portability layer. Third-party OS images and vendor firmware remain property of their respective owners.",
      footerSponsor:
        'Package mirror infrastructure (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>) is generously sponsored by <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a>.'
    }
  };

  const zhCache = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in zhCache)) zhCache[key] = el.innerHTML;
  });

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");

  function setLang(lang) {
    const isEn = lang === "en";
    htmlEl.lang = isEn ? "en" : "zh-CN";
    htmlEl.setAttribute("data-lang", lang);
    langToggle.textContent = isEn ? "中文" : "EN";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.innerHTML = isEn && i18n.en[key] ? i18n.en[key] : zhCache[key];
    });
    try {
      localStorage.setItem("chromaos-lang", lang);
    } catch (_) {}
  }

  let savedLang = "zh";
  try {
    const stored = localStorage.getItem("chromaos-lang");
    if (stored === "en" || stored === "zh") savedLang = stored;
  } catch (_) {}
  setLang(savedLang);

  langToggle.addEventListener("click", () => {
    setLang(htmlEl.getAttribute("data-lang") === "zh" ? "en" : "zh");
  });

  // Mobile nav
  const navBurger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");
  navBurger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copyText(text, msgZh, msgEn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const isEn = htmlEl.getAttribute("data-lang") === "en";
    showToast(isEn ? msgEn : msgZh);
  }

  document.querySelectorAll(".copy-qq").forEach((el) => {
    el.addEventListener("click", () => {
      const qq = el.getAttribute("data-qq") || "1092274657";
      copyText(qq, `已复制 QQ 群号：${qq}`, `Copied QQ Group: ${qq}`);
    });
  });

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.getAttribute("data-copy-target"));
      if (target) {
        copyText(target.innerText.trim(), "已复制构建命令", "Copied build commands");
      }
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  document.querySelectorAll(".lightbox-trigger").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.getAttribute("data-src");
      lightboxCap.textContent = el.getAttribute("data-caption") || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
})();

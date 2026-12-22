(() => {
  const i18n = {
    en: {
      navRelease: "Release",
      navFeatures: "Design",
      navArch: "Stack",
      navShowcase: "Showcase",
      navHardware: "Hardware",
      navRepos: "Repos",
      navDocs: "Docs ↗",
      announceText: "ChromaOS 45 OOBE is out · Xiaomi Pad 8 Pro →",
      heroTitle: "Bare-metal desktop OS<br />for Android silicon",
      heroLead:
        "Powered by near-mainline <strong>Linux 7.4</strong>, <strong>Mesa ChromaVK 27.0</strong>, and lossless <strong>Visor dual-boot</strong>. Run the standalone <strong>ChromaOS 45 (Fedora 45 ARM64)</strong> distribution, or use the portability layer to run desktop, Linux, and Android apps natively on Snapdragon 8 Elite hardware.",
      ctaDownload: "Download v45-20261222",
      ctaInstall: "Install &amp; Build Guide",
      ctaQQ: "QQ Group: 1092274657",
      zoomHint: "Expand",
      st1Title: "Cyberpunk 2077",
      st2Title: "Stellar Blade",
      st3Title: "Resident Evil 9",
      st4Title: "Native Desktop",
      mKernel: "Near-mainline ARM64 kernel &amp; SM8750 DTS",
      mGpu: "Open-source drm/msm + Vulkan 1.4 stack",
      mDistro: "Standalone aarch64 distro &amp; signed DNF repo",
      mBoot: "Lossless dual-boot keeping HyperOS intact",
      relLatest: "LATEST RELEASE",
      relTitle: "ChromaOS 45 OOBE Release",
      relDesc:
        "First hardware-verified <strong>Fedora 45 aarch64</strong> loopback release with a GPU-accelerated QtQuick / Wayland first-boot installer (<code>chromaos-firstboot</code>). Connect to Wi-Fi and install <strong>KDE Plasma 6</strong>, <strong>GNOME</strong>, or Minimal — shipping with <code>plasma-keyboard</code> auto-popup OSK and ChromaOS system branding.",
      uefiTitle: "Prerequisite: install UEFI for Xiaomi Pad 8 Pro (piano) first",
      uefiBody:
        'Please install any compatible UEFI for <strong>Xiaomi Pad 8 Pro (<code>piano</code>)</strong> first (such as <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>). If you are unsure how to install it, send this page or repository URL to your <strong>AI Agent</strong> tool for guided setup.',
      relDlBtn: "Download (717.2 MiB)",
      relNotesBtn: "Release Notes ↗",
      specAssetLabel: "RELEASE ASSET · SHA256",
      specSize: "717.2 MiB archive · 24 GiB sparse ext4 image + ESP boot files",
      copyShort: "Copy",
      specStackLabel: "SIGNED RPM STACK",
      secPillarsTag: "CORE DESIGN",
      secPillarsTitle: "Two complementary tracks: distro and portability layer",
      secPillarsSub:
        "Decouple hundreds of gigabytes of desktop userland from device enablement so new ports focus strictly on kernel, firmware, graphics, and boot.",
      b1Title: "ChromaOS 45 · Standalone Fedora 45 ARM64",
      b1Body:
        "Built from official Fedora 45 <code>aarch64</code> repos with <code>dnf5</code>. Kernel, <code>ChromaVK 27.0</code>, Iris VA-API, and ADSP sensors ship as signed RPMs updated through <code>repo.code002.xyz</code>.",
      b2Title: "Lossless Visor Dual-Boot",
      b2Body:
        "Injects a key <code>selector</code> and <code>Mu-Silicium UEFI</code> into <code>boot_a / boot_b</code> without modifying <code>uefi_a / dtbo_a</code>. Keep stock HyperOS intact and switch anytime at boot.",
      b3Title: "Zero Source Rebuild Portability",
      b3Body:
        "No need to recompile ChromiumOS / openFyde userland per board. Dynamic ELF and config patchers (<code>patchers.py</code>), declarative <code>device.yaml</code>, and deduplicated firmware handle bring-up.",
      b4Title: "KVM-Free Native Linux &amp; Vulkan",
      b4Body:
        "On commercial tablets lacking KVM, <code>cros-container</code> uses <code>unshare + pivot_root</code> to run Debian 13 with direct host DRM / Wayland and Adreno 830 Vulkan for Steam and Proton ARM64.",
      secArchTitle: "Layered System &amp; Build Architecture",
      secArchSub:
        "From UEFI handoff through graphics and desktop environments, each layer is maintained and verified independently.",
      l5Title: "Desktop &amp; Userland",
      l5Sub: "Two deployment tracks",
      l4Title: "Graphics, VPU &amp; Sensors",
      l4Sub: "Open-source acceleration",
      l3Title: "Board &amp; Firmware Pool",
      l3Sub: "Deduplicated across boards",
      l2Title: "Kernel &amp; Initramfs",
      l2Sub: "No proprietary kgsl-3d0",
      l1Title: "Boot &amp; Signed Repo",
      l1Sub: "Non-destructive dual-boot",
      secShowTag: "VERIFIED ON REAL HARDWARE",
      secShowTitle: "Xiaomi Pad 8 Pro Hardware Showcase",
      secShowSub:
        "Zero cloud streaming: everything renders locally on Snapdragon 8 Elite (SM8750) silicon. Click any image to expand.",
      g1Title: "Cyberpunk 2077",
      g2Title: "Stellar Blade",
      g3Title: "Resident Evil 9",
      g4Title: "Native Desktop UI",
      g5Title: "Android Subsystem",
      benchTitle: "Adreno 830 Open-Source Vulkan Benchmarks",
      benchSub: "Measured on Linux 7.4.0-rc6 · Turnip Vulkan 1.4.370 · 1100 MHz",
      benchVertex: "Vertex throughput",
      benchGouraud: "Gouraud shading",
      bench60s: "FurMark 60s 1080p score",
      secHwTitle: "Reference Hardware Matrix: Xiaomi Pad 8 Pro (<code>piano</code>)",
      secHwSub:
        "Built on near-mainline Linux 7.4.0-rc6 with open-source graphics, hardware video decode, and sensor stacks.",
      thSub: "Subsystem",
      thChip: "Hardware / IC",
      thDrv: "Kernel Driver &amp; Stack",
      thState: "Status",
      stOk: "Working",
      hwDispCol: "Display &amp; Touch",
      hwVideoCol: "Video Codec",
      hwAudCol: "Audio",
      hwSenCol: "Sensors",
      hwPeriCol: "Peripherals &amp; OSK",
      secRepoTitle: "Open-Source Repositories &amp; Mirror",
      secRepoSub:
        "Decoupled repositories under <code>github.com/Project-ChromaOS</code>, each verified with automated CI.",
      rOS: "Standalone ARM64 Linux distro (<code>dnf5</code>, KDE Plasma 6 / GNOME Wayland, hardware RPMs &amp; OOBE releases).",
      rMesa: "ChromaVK Vulkan 1.4 driver and Mesa 27.0 graphics stack tuned for Adreno 830.",
      rMirror: "GPG-signed RPM package mirror serving shared <code>aarch64</code> and board packages (sponsored by Jtti).",
      rBuild: "Unified multi-device meta-builder (<code>./compile.sh</code>) and Docker build workspace.",
      rCore: "Universal static <code>initramfs</code>, ELF/ARC++ patchers, and GPT/ESP verifier.",
      rUefi: "Non-destructive <code>Mu-Silicium</code> + key <code>selector</code> + Visor boot package.",
      rKernel: "Near-mainline ARM64 kernel tree, SM8750 / <code>piano</code> DTS, and layered Kconfig fragments.",
      rFw: "Deduplicated shared wireless, SoC, and board <code>/lib/firmware</code> repository.",
      rCc: "KVM-free Debian 13 container daemon with <code>xwayland-run</code> and GPU passthrough.",
      rPiano: "Reference BSP, configs, and hardware daemons for Xiaomi Pad 8 Pro (<code>piano</code>).",
      rDocs: "Architecture handbook, porting steps, dual-boot guide, and troubleshooting (EN / ZH).",
      secQuickTitle: "Quick Deploy &amp; Build",
      secQuickSub:
        "Flash the prebuilt ChromaOS 45 OOBE release directly, or build from source on Ubuntu / Debian / WSL2.",
      tabFlash: "Flash v45 OOBE (TWRP)",
      tabOS: "Build ChromaOS 45",
      tabPort: "Portability Build",
      copyBtn: "Copy",
      termNote:
        "The default boot entry specifies <code>chroma.partlabel=linux</code>. If you place the image on <code>win_data</code> or <code>userdata</code>, update <code>/loader/entries/chromaos-piano.conf</code> accordingly. Select <code>Xiaomi Pad 8 Pro (ChromaOS 45 OOBE)</code> in Visor to launch the setup wizard.",
      sponsorTag: "INFRASTRUCTURE SPONSOR",
      sponsorCopy:
        'Special thanks to <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a> for generously sponsoring the Hong Kong cloud server powering ChromaOS 45\'s signed RPM / DNF mirror (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>) and official website.',
      sponsorBtn: "Visit Jtti ↗",
      commTitle: "Join Community &amp; Porting",
      commDesc:
        "Porting to another Snapdragon or ARM64 Android device, or debugging kernel, DRM, touch, or UEFI boot issues? Join the QQ group or open an issue on GitHub.",
      commBtn: "Copy QQ Group: 1092274657",
      commContrib: "Contributing Guide ↗",
      noticeTitle: "Positioning &amp; Compliance",
      noticeBody:
        "Project ChromaOS is an independent open-source hardware enablement layer, modular builder, and Fedora 45 ARM64 distribution. <strong>Zero proprietary third-party OS images are stored or redistributed</strong>. Licensed under <strong>MITNC-1.0</strong>.",
      footerNote:
        "Open-source bare-metal portability layer and standalone ARM64 desktop distribution. Third-party OS images and vendor firmware remain property of their respective owners.",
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

  function currentLang() {
    return htmlEl.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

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
    setLang(currentLang() === "zh" ? "en" : "zh");
  });

  // Mobile menu
  const navBurger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");
  navBurger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Toast & Clipboard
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
    showToast(currentLang() === "en" ? msgEn : msgZh);
  }

  document.querySelectorAll(".copy-qq").forEach((el) => {
    el.addEventListener("click", () => {
      const qq = el.getAttribute("data-qq") || "1092274657";
      copyText(qq, `已复制 QQ 群号：${qq}`, `Copied QQ Group: ${qq}`);
    });
  });

  document.querySelectorAll("[data-copy-raw]").forEach((el) => {
    el.addEventListener("click", () => {
      const raw = el.getAttribute("data-copy-raw") || "";
      copyText(raw, "已复制 SHA256 校验值", "Copied SHA256 checksum");
    });
  });

  // Hero Interactive Stage
  const stageImg = document.getElementById("stageImg");
  const stageHud = document.getElementById("stageHud");
  const stageViewport = document.getElementById("stageViewport");
  const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));
  let activeStageTab = stageTabs[0];

  function selectStageTab(tab) {
    if (!tab) return;
    activeStageTab = tab;
    stageTabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    const nextSrc = tab.getAttribute("data-src");
    const nextHud = tab.getAttribute("data-hud");
    if (stageImg.getAttribute("src") !== nextSrc) {
      stageImg.style.opacity = "0.35";
      stageImg.onload = () => {
        stageImg.style.opacity = "1";
      };
      stageImg.setAttribute("src", nextSrc);
      if (stageImg.complete) {
        stageImg.style.opacity = "1";
      }
    }
    stageHud.textContent = nextHud || "";
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectStageTab(tab));
  });

  // Quick Start Tabs
  const termTabs = Array.from(document.querySelectorAll(".term-tab"));
  const termPanels = Array.from(document.querySelectorAll(".term-panel"));
  const copyTermBtn = document.getElementById("copyTermBtn");

  termTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      termTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      termPanels.forEach((p) => {
        p.classList.toggle("is-active", p.getAttribute("data-panel") === target);
      });
    });
  });

  if (copyTermBtn) {
    copyTermBtn.addEventListener("click", () => {
      const active = document.querySelector(".term-panel.is-active");
      if (active) {
        copyText(active.innerText.trim(), "已复制命令", "Copied commands");
      }
    });
  }

  // Lightbox with Prev / Next + Escape + Arrow Keys
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const galleryTriggers = Array.from(document.querySelectorAll(".lightbox-trigger"));
  let lbItems = galleryTriggers.map((el) => ({
    src: el.getAttribute("data-src"),
    zh: el.getAttribute("data-caption-zh") || "",
    en: el.getAttribute("data-caption-en") || ""
  }));
  let lbIndex = 0;

  function renderLightbox(index) {
    if (!lbItems.length) return;
    lbIndex = (index + lbItems.length) % lbItems.length;
    const item = lbItems[lbIndex];
    lightboxImg.src = item.src;
    lightboxCap.textContent = currentLang() === "en" ? item.en : item.zh;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function openLightboxBySrc(src, zh, en) {
    const idx = lbItems.findIndex((item) => item.src === src);
    if (idx >= 0) {
      openLightbox(idx);
    } else {
      lightboxImg.src = src;
      lightboxCap.textContent = currentLang() === "en" ? en : zh;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  galleryTriggers.forEach((el, idx) => {
    el.addEventListener("click", () => openLightbox(idx));
  });

  if (stageViewport) {
    const launchStage = () => {
      if (!activeStageTab) return;
      openLightboxBySrc(
        activeStageTab.getAttribute("data-src"),
        activeStageTab.getAttribute("data-caption-zh") || "",
        activeStageTab.getAttribute("data-caption-en") || ""
      );
    };
    stageViewport.addEventListener("click", launchStage);
    stageViewport.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        launchStage();
      }
    });
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => renderLightbox(lbIndex - 1));
  lightboxNext.addEventListener("click", () => renderLightbox(lbIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(lbIndex + 1);
  });
})();

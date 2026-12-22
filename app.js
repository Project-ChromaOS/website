(() => {
  const i18n = {
    en: {
      navQuick: "Build & Install",
      navHardware: "Hardware",
      navShowcase: "Showcase",
      navRepos: "Repositories",
      navDocs: "Docs",
      noticeBarTitle: "ChromaOS 45 OOBE Released (v45-20261222)",
      noticeBarBody:
        'Please install any compatible UEFI for Xiaomi Pad 8 Pro (<code>piano</code>) first (such as <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>). If unsure how, send the repo to your AI Agent tool. Grab the image from the <a href="https://github.com/Project-ChromaOS/OS/releases/tag/v45-20261222" target="_blank" rel="noopener noreferrer">Release page</a>.',
      heroTitle: "Run Desktop Linux on Android ARM64 Hardware",
      heroTagline:
        "Non-destructive Visor dual-boot and open-source drivers paired with near-mainline Linux 7.4, Mesa ChromaVK 27.0, and a signed DNF repository for tablets like Xiaomi Pad 8 Pro.",
      btnRelease: "Download v45",
      btnQuick: "Build & Install",
      btnDocs: "Porting Docs",
      btnMirror: "DNF Mirror",
      btnQQ: "QQ Group",
      statusTitle: "Current Status & Positioning",
      statusBody:
        "ChromaOS 45 OOBE (<code>v45-20261222</code> · <code>717.2 MiB</code>) is verified on Xiaomi Pad 8 Pro hardware with <code>kernel-chromaos-7.4.0~rc6-3</code>, <code>Mesa ChromaVK 27.0.0-17</code>, <code>chromaos-vaapi-iris-1.1.0-4</code>, <code>libssc</code> auto-rotate, and <code>plasma-keyboard</code> OSK. Repositories contain only the independent distro and open-source hardware enablement layer — zero proprietary third-party OS images.",
      secQuickTitle: "Build & Install",
      secQuickLead:
        "Flash the prebuilt ChromaOS 45 OOBE loopback image directly, or build from source on Ubuntu / Debian / WSL2.",
      uefiWarn:
        '<strong>Prerequisite:</strong> Install any compatible UEFI for <strong>Xiaomi Pad 8 Pro (<code>piano</code>)</strong> first (such as <a href="https://github.com/Project-ChromaOS/UEFI-ChromaOS" target="_blank" rel="noopener noreferrer">UEFI-ChromaOS</a>). If you are unsure how to install UEFI, send this page or repository link to your <strong>AI Agent</strong> tool for assistance.',
      tabFlash: "Flash v45 OOBE (TWRP)",
      tabOS: "Build ChromaOS 45",
      tabPort: "Portability Build",
      copyBtn: "Copy",
      codeNote:
        "The default boot entry specifies <code>chroma.partlabel=linux</code>. Update <code>/loader/entries/chromaos-piano.conf</code> if you place the image on <code>win_data</code> or <code>userdata</code>.",
      relNotesLink: "View full release notes",
      secHwTitle: "Supported Hardware: Xiaomi Pad 8 Pro (<code>piano</code>)",
      secHwLead:
        "Reference Snapdragon 8 Elite (SM8750) board running entirely on near-mainline Linux 7.4.0-rc6 and open-source userspace drivers without downstream <code>kgsl-3d0</code>.",
      thSub: "Subsystem",
      thChip: "Hardware / IC",
      thDrv: "Kernel Driver & Packages",
      thState: "Status",
      stOk: "Working",
      hwDispCol: "<strong>Display &amp; Touch</strong>",
      hwVideoCol: "<strong>Video Codec</strong>",
      hwAudCol: "<strong>Audio</strong>",
      hwSenCol: "<strong>Sensors</strong>",
      hwPeriCol: "<strong>Peripherals &amp; OSK</strong>",
      secShowTitle: "Hardware Screenshots & Benchmarks",
      secShowLead:
        "All shots run locally on Xiaomi Pad 8 Pro (SM8750) with zero cloud streaming. Click any image to expand.",
      g1Title: "Cyberpunk 2077",
      g2Title: "Stellar Blade",
      g3Title: "Resident Evil 9",
      g4Title: "Native Desktop UI",
      g5Title: "Android Subsystem",
      g6Title: "GPU Benchmarks",
      bColItem: "Benchmark",
      bColResult: "Measured Result",
      bColEnv: "Environment / Notes",
      bFurNote: "60s 1080p score 1,980 · Turnip Vulkan 1.4.370 · 1100 MHz",
      bGameNote: "PC Games (Xwayland / Proton ARM64)",
      bGameEnv: "Resident Evil 9 (-25.0W) / Cyberpunk 2077 (-21.9W) / Stellar Blade (-23.2W)",
      secRepoTitle: "Open-Source Repositories & Mirror",
      secRepoLead:
        "Decoupled components under <code>github.com/Project-ChromaOS</code> with automated CI verification.",
      rColRepo: "Repository / Service",
      rColStack: "Stack",
      rColDesc: "Purpose",
      rOS: "Standalone ARM64 Linux distro (<code>dnf5</code>, KDE Plasma 6 / GNOME Wayland & OOBE releases)",
      rMesa: "ChromaVK Vulkan 1.4 driver and Mesa 27.0 stack tuned for Adreno 830",
      rMirror: "Official GPG-signed RPM package mirror (HK cloud server sponsored by Jtti)",
      rBuild: "Unified multi-device meta-builder (<code>./compile.sh</code>) and Docker build workspace",
      rCore: "Universal static <code>initramfs</code>, dynamic patchers & GPT/ESP verifier",
      rUefi: "Non-destructive <code>Mu-Silicium</code> + key <code>selector</code> + Visor boot package",
      rKernel: "Near-mainline ARM64 kernel tree, SM8750 / <code>piano</code> DTS & layered Kconfig",
      rFw: "Deduplicated shared <code>/lib/firmware</code> repository",
      rCc: "KVM-free Debian 13 container daemon with <code>xwayland-run</code> and Vulkan passthrough",
      rPiano: "Reference BSP, configs, and hardware daemons for Xiaomi Pad 8 Pro (<code>piano</code>)",
      rDocs: "Architecture, multi-device porting handbook, dual-boot guide & troubleshooting",
      sponsorTitle: "Infrastructure Sponsor",
      sponsorBody:
        'Special thanks to <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a> for generously sponsoring the Hong Kong cloud server powering ChromaOS 45\'s signed RPM / DNF mirror (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>) and official website.',
      sponsorBtn: "Visit Jtti",
      commTitle: "Community & License",
      commBody:
        'Porting desktop Linux to another Snapdragon / ARM64 device, or debugging kernel, DRM, touch, or UEFI boot? Join the QQ group or read the contribution guide. Licensed under <a href="https://github.com/Project-ChromaOS/website/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MITNC-1.0</a>; zero proprietary third-party OS images are hosted or redistributed.',
      commQQBtn: "Copy QQ: 1092274657",
      commContrib: "Contributing Guide",
      footerLicense:
        'Released under the <a href="https://github.com/Project-ChromaOS/website/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MITNC-1.0</a> License · Package mirror (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>) is sponsored by <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a>.'
    }
  };

  const zhCache = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!(key in zhCache)) zhCache[key] = el.innerHTML;
  });

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  function currentLang() {
    return htmlEl.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function setLang(lang) {
    const isEn = lang === "en";
    htmlEl.lang = isEn ? "en" : "zh-CN";
    htmlEl.setAttribute("data-lang", lang);
    langLabel.textContent = isEn ? "中文" : "EN";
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

  // Light / Dark theme toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    const isDark = htmlEl.classList.toggle("dark");
    try {
      localStorage.setItem("chromaos-theme", isDark ? "dark" : "light");
    } catch (_) {}
  });

  // Subtle navbar bottom border on scroll
  const siteNav = document.getElementById("siteNav");
  function syncNavBorder() {
    siteNav.classList.toggle("is-scrolled", window.scrollY > 4);
  }
  syncNavBorder();
  window.addEventListener("scroll", syncNavBorder, { passive: true });

  // Mobile nav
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

  document.querySelectorAll(".copy-raw").forEach((el) => {
    el.addEventListener("click", () => {
      const raw = el.getAttribute("data-copy-raw") || "";
      copyText(raw, "已复制完整 SHA256", "Copied full SHA256");
    });
  });

  // Code Group Tabs
  const codeTabs = Array.from(document.querySelectorAll(".code-tab"));
  const codePanels = Array.from(document.querySelectorAll(".code-panel"));
  const copyCodeBtn = document.getElementById("copyCodeBtn");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      codeTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      codePanels.forEach((p) => {
        p.classList.toggle("is-active", p.getAttribute("data-panel") === target);
      });
    });
  });

  copyCodeBtn.addEventListener("click", () => {
    const active = document.querySelector(".code-panel.is-active");
    if (active) {
      copyText(active.innerText.trim(), "已复制命令", "Copied commands");
    }
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const items = Array.from(document.querySelectorAll(".lightbox-trigger")).map((el) => ({
    src: el.getAttribute("data-src"),
    zh: el.getAttribute("data-caption-zh") || "",
    en: el.getAttribute("data-caption-en") || ""
  }));
  let lbIndex = 0;

  function renderLightbox(index) {
    if (!items.length) return;
    lbIndex = (index + items.length) % items.length;
    lightboxImg.src = items[lbIndex].src;
    lightboxCap.textContent = currentLang() === "en" ? items[lbIndex].en : items[lbIndex].zh;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  document.querySelectorAll(".lightbox-trigger").forEach((el, idx) => {
    el.addEventListener("click", () => openLightbox(idx));
  });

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

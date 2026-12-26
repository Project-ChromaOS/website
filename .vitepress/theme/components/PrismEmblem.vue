<template>
  <div class="prism-emblem" aria-hidden="true">
    <div class="prism-glow"></div>
    <svg
      class="prism-svg"
      viewBox="0 0 260 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="chromaFrameGrad" x1="28" y1="16" x2="232" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--pe-frame-a)" />
          <stop offset="50%" stop-color="var(--pe-frame-b)" />
          <stop offset="100%" stop-color="var(--pe-frame-c)" />
        </linearGradient>
        <linearGradient id="chromaGlassBg" x1="40" y1="24" x2="220" y2="224" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--pe-bg-top)" />
          <stop offset="100%" stop-color="var(--pe-bg-bot)" />
        </linearGradient>
        <linearGradient id="chromaFacetMain" x1="158" y1="54" x2="82" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--pe-facet-a)" />
          <stop offset="55%" stop-color="var(--pe-facet-b)" />
          <stop offset="100%" stop-color="var(--pe-facet-c)" />
        </linearGradient>
        <linearGradient id="chromaBeamIn" x1="36" y1="62" x2="112" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--pe-beam-start)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--pe-beam-end)" stop-opacity="1" />
        </linearGradient>
        <clipPath id="chromaInnerClip">
          <path d="M68 24H192L222 54V194L192 224H68L38 194V54L68 24Z" />
        </clipPath>
      </defs>

      <!-- Outer chamfered octagonal frame -->
      <path
        d="M64 16H196L230 50V198L196 232H64L30 198V50L64 16Z"
        fill="url(#chromaGlassBg)"
        stroke="url(#chromaFrameGrad)"
        stroke-width="2.5"
      />

      <!-- Inner bevel highlight -->
      <path
        d="M68 24H192L222 54V194L192 224H68L38 194V54L68 24Z"
        fill="none"
        stroke="var(--pe-bevel)"
        stroke-width="1"
      />

      <!-- Clipped light beam & 4 refracted chromatic ribbons -->
      <g clip-path="url(#chromaInnerClip)">
        <!-- Diagonal ambient specular sheen -->
        <polygon points="38,24 146,24 38,148" fill="var(--pe-sheen)" />

        <!-- Incoming beam -->
        <polygon points="28,48 117,108 106,124 28,68" fill="url(#chromaBeamIn)" />

        <!-- Refracted 4-ribbon spectrum (Blue, Emerald, Amber, Red) -->
        <g class="prism-ribbons">
          <polygon points="108,116 232,208 232,232 204,232 103,128" fill="#2563eb" opacity="0.92" />
          <polygon points="113,109 232,181 232,209 108,117" fill="#10b981" opacity="0.92" />
          <polygon points="117,104 232,154 232,182 112,110" fill="#f59e0b" opacity="0.94" />
          <polygon points="120,101 232,126 232,155 117,105" fill="#ef4444" opacity="0.92" />
        </g>

        <!-- Internal prism refraction overlay -->
        <polygon
          points="160,52 103,115 118,139 148,114"
          fill="var(--pe-internal)"
        />
      </g>

      <!-- Faceted glass prism diamond -->
      <g class="prism-crystal">
        <polygon
          points="166,48 114,96 76,174 128,154 176,104"
          fill="url(#chromaFacetMain)"
          stroke="var(--pe-crystal-stroke)"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
        <line x1="166" y1="48" x2="128" y2="154" stroke="var(--pe-crystal-edge)" stroke-width="1.2" />
        <line x1="114" y1="96" x2="176" y2="104" stroke="var(--pe-crystal-edge)" stroke-width="1" opacity="0.65" />
        <line x1="76" y1="174" x2="114" y2="96" stroke="var(--pe-crystal-edge)" stroke-width="1.1" opacity="0.8" />
        <polygon
          points="166,48 134,88 176,104"
          fill="var(--pe-top-facet)"
        />
      </g>
    </svg>

    <div class="prism-caption">
      <div class="prism-wordmark">ChromaOS</div>
      <div class="prism-sub">ARM64 · SM8750 · Linux 7.4</div>
    </div>
  </div>
</template>

<style scoped>
.prism-emblem {
  --pe-frame-a: rgba(15, 23, 42, 0.24);
  --pe-frame-b: rgba(100, 116, 139, 0.35);
  --pe-frame-c: rgba(15, 23, 42, 0.16);
  --pe-bg-top: #101624;
  --pe-bg-bot: #0b0f18;
  --pe-bevel: rgba(255, 255, 255, 0.14);
  --pe-sheen: rgba(255, 255, 255, 0.045);
  --pe-beam-start: #f8fafc;
  --pe-beam-end: #ffffff;
  --pe-facet-a: rgba(226, 232, 240, 0.42);
  --pe-facet-b: rgba(148, 163, 184, 0.2);
  --pe-facet-c: rgba(30, 41, 59, 0.35);
  --pe-internal: rgba(255, 255, 255, 0.16);
  --pe-top-facet: rgba(255, 255, 255, 0.22);
  --pe-crystal-stroke: rgba(255, 255, 255, 0.62);
  --pe-crystal-edge: rgba(255, 255, 255, 0.52);

  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  user-select: none;
}

:global(html.dark) .prism-emblem {
  --pe-frame-a: rgba(226, 232, 240, 0.42);
  --pe-frame-b: rgba(148, 163, 184, 0.22);
  --pe-frame-c: rgba(148, 163, 184, 0.32);
  --pe-bg-top: #181f2e;
  --pe-bg-bot: #0d111a;
  --pe-bevel: rgba(255, 255, 255, 0.16);
}

.prism-glow {
  position: absolute;
  top: 40%;
  left: 50%;
  width: 260px;
  height: 220px;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    ellipse at 58% 60%,
    rgba(37, 99, 235, 0.14),
    rgba(16, 185, 129, 0.08) 42%,
    rgba(245, 158, 11, 0.06) 66%,
    transparent 76%
  );
  filter: blur(22px);
  pointer-events: none;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.prism-svg {
  position: relative;
  width: min(100%, 248px);
  height: auto;
  filter: drop-shadow(0 20px 38px rgba(15, 23, 42, 0.18));
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

:global(html.dark) .prism-svg {
  filter: drop-shadow(0 22px 44px rgba(0, 0, 0, 0.52));
}

.prism-ribbons {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
  transform-origin: 112px 112px;
}

.prism-emblem:hover .prism-svg {
  transform: translateY(-3px);
}

.prism-emblem:hover .prism-ribbons {
  transform: scale(1.035);
}

.prism-emblem:hover .prism-glow {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1.06);
}

.prism-caption {
  position: relative;
  margin-top: 14px;
  text-align: center;
}

.prism-wordmark {
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: var(--chroma-ink, var(--vp-c-text-1));
}

.prism-sub {
  margin-top: 5px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--chroma-muted, var(--vp-c-text-3));
}

@media (max-width: 959px) {
  .prism-svg {
    width: 176px;
  }

  .prism-wordmark {
    font-size: 24px;
  }

  .prism-glow {
    width: 200px;
    height: 180px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prism-svg,
  .prism-ribbons,
  .prism-glow {
    transition: none;
  }

  .prism-emblem:hover .prism-svg,
  .prism-emblem:hover .prism-ribbons,
  .prism-emblem:hover .prism-glow {
    transform: none;
  }
}
</style>

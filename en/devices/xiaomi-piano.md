# Xiaomi Pad 8 Pro (`piano` / SM8750)

::: tip Editable Devices Wiki (postmarketOS-style)
Community-editable device matrices live on [**ChromaOS Wiki — Devices**](https://code002.xyz/wiki/index.php/Devices) ([**Xiaomi Pad 8 Pro page**](https://code002.xyz/wiki/index.php/Xiaomi_Pad_8_Pro_(xiaomi-piano))). Sign in with **GitHub** to edit or add new devices.
:::

**Xiaomi Pad 8 Pro (`piano`)** is the reference platform for Project ChromaOS and **ChromaOS 45**, powered by Snapdragon 8 Elite (SM8750) on near-mainline **Linux `7.4.0-rc6`** with fully open-source graphics, video decode, and sensor stacks — no downstream `kgsl-3d0`.

## Hardware Support Matrix

| Subsystem | Hardware / IC | Kernel Driver & Packages | Status |
| --- | --- | --- | --- |
| **SoC / CPU** | Qualcomm SM8750 (Snapdragon 8 Elite) | `arm64`, `cpuidle.governor=teo`, built-in UFS boot | Working |
| **GPU / Compute** | Adreno 830 (`3d00000.gpu`) | `drm/msm` + `mesa-*-27.0.0-34.chromaos` (ChromaVK / DXR 1.2 / PRISM K2 / RustiCL) | Working |
| **PRISM K2 / NPU** | Adreno 830 + Hexagon V79 CDSP | `chromaos-prism-2.0.0-1` (`K2 Flash-400K` / `Pro-600k`) + `chromaos-prism-ffx` + `chromaos-gaming` | Working |
| **Display & Touch** | Novatek NT36532 Dual-DSI + `spi1.0` THP | `panel-novatek-nt36532` (3200×2136 @ 144 Hz) + `piano-touchd` | Working |
| **Video Codec** | Qualcomm Iris VPU35 | `qcom_iris` + `chromaos-vaapi-iris-1.1.0-4` (H.264/HEVC/VP9) | Working |
| **Audio** | ADSP Q6APM + 4× FS19xx | `snd_soc_sc8280xp` + quad-speaker ALSA UCM2 | Working |
| **Sensors** | ADSP Sensor Core (Service 400) | `chromaos-libssc-0.4.4-1` + `chromaos-iio-sensor-proxy-3.9-11` | Working |
| **Wi-Fi 7 / BT** | Qualcomm WCN7860 hw2.0 (`17cb:110e`) | `ath12k_wifi7_pci` + `hci_uart` (QCA) | Working |
| **Peripherals & OSK** | Nanosic WN8030 + USB-C DP AltMode | `hid_nanosic_wn8030`, `pmic_glink_altmode`, `plasma-keyboard` | Working |

## Hardware Screenshots & Benchmarks

All runs execute locally on device with zero cloud streaming. Click any shot to expand and use left/right arrow keys to browse:

<ShowcaseGallery />

### Measured Benchmarks

| Benchmark | Result | Environment / Notes |
| --- | --- | --- |
| `vkmark 2025.01` | **25,134** | Wayland · Adreno 830v1 · Linux 7.4.0-rc6 (Vertex `26,719 FPS` / Gouraud `23,608 FPS`) |
| `FurMark 2.11 (VK) 1080p` | **2,566 pts (42.8 FPS)** | A8xx `HYBRID_Z` FlexRender (up from `2,103`) · ChromaVK `27.0.0-34` · `1100 MHz` |
| **Prism K2 Flash-400K (`PRSN v7`)** | **6.74 ms** (`360p→900p`) / **10.36 ms** (`480p→1080p`) | Adreno 830 @ `1100 MHz` full-res (**`3.37 / 5.18 ms/f`** amortized @ `INTERVAL=2`); 8-unseen-AAA zero-shot `1.5× +1.140 dB` / `2.0× +0.565 dB`, CJK/EN HUD `+1.430 / +0.743 dB` |
| **Prism K2 Pro-600k (`PRSN v6`)** | **10.86 ms** (`480×320`) / **14.81 ms** (`360p→900p`) | Flagship 593K model; 8-unseen-AAA zero-shot `1.5× +1.273 dB` / `2.0× +0.698 dB`, CJK/EN HUD `+1.568 / +0.846 dB` |
| PC Games (Proton ARM64 + PRISM K2) | **37.9–43.5 native → 75–90+ FPS w/ 2× FG** | Cyberpunk 2077 (`1920×1280` + K2 + Track B 2× FG), Resident Evil 9, Stellar Blade |

## Related Repositories

- [`device_xiaomi/piano`](https://github.com/Project-ChromaOS/device_xiaomi/tree/main/piano) — board configs, `piano-touchd`, `udev`, and ALSA UCM2
- [`Mesa-Chromaos`](https://github.com/Project-ChromaOS/Mesa-Chromaos) & [`Prism`](https://github.com/Project-ChromaOS/Prism) — ChromaVK 27.0 driver, `VK_CHROMA_prism`, and `prismd`
- [**Prism K2 Flash-400K**](https://huggingface.co/mycode002/Prism-K2-Flash-400K) & [**Prism K2 Pro-600k**](https://huggingface.co/mycode002/Prism-K2-Pro-600K) — GPL-3.0 open neural SR weights on Hugging Face
- [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) — `Mu-Silicium` + `selector` + Visor boot package
- [`OS` (Release `v45-20261222`)](/en/release) — latest prebuilt OOBE release & signed DNF repo

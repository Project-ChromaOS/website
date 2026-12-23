# Xiaomi Pad 8 Pro (`piano` / SM8750)

::: tip Editable Devices Wiki (postmarketOS-style)
Community-editable device matrices live on [**ChromaOS Wiki — Devices**](https://code002.xyz/wiki/index.php/Devices) ([**Xiaomi Pad 8 Pro page**](https://code002.xyz/wiki/index.php/Xiaomi_Pad_8_Pro_(xiaomi-piano))). Sign in with **GitHub** to edit or add new devices.
:::

**Xiaomi Pad 8 Pro (`piano`)** is the reference platform for Project ChromaOS and **ChromaOS 45**, powered by Snapdragon 8 Elite (SM8750) on near-mainline **Linux `7.4.0-rc6`** with fully open-source graphics, video decode, and sensor stacks — no downstream `kgsl-3d0`.

## Hardware Support Matrix

| Subsystem | Hardware / IC | Kernel Driver & Packages | Status |
| --- | --- | --- | --- |
| **SoC / CPU** | Qualcomm SM8750 (Snapdragon 8 Elite) | `arm64`, `cpuidle.governor=teo`, built-in UFS boot | Working |
| **GPU / Compute** | Adreno 830 (`3d00000.gpu`) | `drm/msm` + `mesa-*-27.0.0-17.chromaos` (ChromaVK / RustiCL) | Working |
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
| `FurMark 2.11 (VK) 1080p` | **34.7–36 FPS** | 60s 1080p score `1,980` · Turnip Vulkan 1.4.370 · `1100 MHz` |
| PC Games (Xwayland / Proton ARM64) | **37.9 / 38.3 / 43.5 FPS** | Resident Evil 9 (`-25.0W`) / Cyberpunk 2077 (`-21.9W`) / Stellar Blade (`-23.2W`) |

## Related Repositories

- [`device-xiaomi-piano`](https://github.com/Project-ChromaOS/device-xiaomi-piano) — board configs, `piano-touchd`, `udev`, and ALSA UCM2
- [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) — `Mu-Silicium` + `selector` + Visor boot package
- [`OS` (Release `v45-20261222`)](/en/release) — latest prebuilt OOBE release

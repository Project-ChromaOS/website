# ChromaOS 45 OOBE (Xiaomi Pad 8 Pro / `piano`)

First hardware-verified **Fedora 45 `aarch64`** loopback release with a GPU-accelerated QtQuick / Wayland first-boot installer (`chromaos-firstboot`), letting you install **KDE Plasma 6**, **GNOME**, or Minimal online.

<ReleaseInfo />

::: warning Prerequisite (Install UEFI First)
Please install any compatible UEFI for **Xiaomi Pad 8 Pro (`piano`)** first (such as [`Project-ChromaOS/UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS)).
If you are unsure how to install UEFI, send this page or repository URL to your **AI Agent** tool for guided setup.
:::

## Release Assets & Checksum

| Asset | Size / Details |
| --- | --- |
| `chromaos-45-xiaomi-piano-oobe-20261222.tar.gz` | `717.2 MiB` compressed (`24 GiB` sparse ext4 image + ESP boot files) |
| `SHA256SUMS.txt` | `112 B` checksum manifest |

Click to copy full SHA256: <CopyChip value="43f203e30a1b35dc5e6922c687875797911a0bbb12e77ae2ee98bf402c756d30" label="43f203e30a1b35dc5e6922c687875797911a0bbb12e77ae2ee98bf402c756d30" copied-label="Copied SHA256" />

## Highlights & Latest Signed RPM Stack

All board enablement, graphics drivers, and gaming packages ship as GPG-signed RPMs via [`repo.code002.xyz`](https://repo.code002.xyz) (existing installs update via `sudo dnf upgrade --refresh`):

- **Graphics, Ray Tracing & PRISM K2**: **Mesa ChromaVK `27.0.0-34.chromaos`** (`mesa-vulkan-drivers`, `mesa-dri-drivers`, `mesa-libEGL`, `mesa-libGL`, `mesa-libgbm`, `mesa-libOpenCL` RustiCL) — Vulkan 1.4, DXR 1.2 Ray Tracing, Mesh Shader, DGC, and **`VK_CHROMA_prism` (PRSN v6/v7 True 2×2 Sub-Pixel HR neural SR + Track B real engine MV & HUD-less 2×–4× frame generation)**
- **PRISM K2 Open Weights & NPU Daemon**: `chromaos-prism-2.0.0-1` (ships GPL-3.0 [**Prism K2 Flash-400K**](https://huggingface.co/mycode002/Prism-K2-Flash-400K) 0.70 MB & [**Prism K2 Pro-600k**](https://huggingface.co/mycode002/Prism-K2-Pro-600K) 1.13 MB, Hexagon V79 `prismd`, and persistent `2000 ms` GPU hangcheck tuning) + `chromaos-prism-ffx-1.0.0-1` (DX12 FidelityFX FG Track B bridge)
- **Gaming Control Panel & Live HUD**: `chromaos-gaming-1.2.0-1` (Chroma Gaming launcher with one-click `K2-Flash / K2 Pro 1280p·2×` presets, NN resolution, FEX tuning & GPU clock control) + `chromaos-hud-1.1.0-2` (live FPS, frame time, 1% Low & DDR frequency overlay)
- **Kernel & DTB**: `kernel-chromaos-7.4.0~rc6-3.fc45` (`7.4.0-rc6-piano-chromaos`), `sm8750-xiaomi-piano-desktop.dtb`, Adreno 830 DRM, WCN7860 Wi-Fi 7 / Bluetooth, UCM2 audio, `piano-touchd`, and ChromaOS Plymouth splash
- **Hardware Video & Sensors**: `chromaos-vaapi-iris-1.1.0-4` (Qualcomm Iris V4L2 M2M VA-API), `chromaos-libssc-0.4.4-1`, `chromaos-hexagonrpc-0.5.0-2`, `chromaos-iio-sensor-proxy-3.9-11` (ADSP auto-rotate)
- **Base & OOBE**: `chromaos-release-45-15`, `chromaos-desktop-config-45-10`, `chromaos-firstboot-1.0-9`, `chromaos-steam-arm64-1.0.0-1`

## Updating Existing ChromaOS 45 Installs

```bash
sudo dnf upgrade --refresh
```

> `chromaos-prism-2.0.0-1` recommends `chromaos-gaming` automatically on upgrade. For fresh installation of the gaming suite, run `sudo dnf install chromaos-prism chromaos-gaming chromaos-hud`.

## Infrastructure Sponsor

Special thanks to [**Jtti**](https://www.jtti.cc) for generously sponsoring the Hong Kong cloud server infrastructure powering ChromaOS 45's signed RPM / DNF repositories ([`repo.code002.xyz`](https://repo.code002.xyz)) and official website.

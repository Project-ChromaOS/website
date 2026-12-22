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

## Highlights & Signed RPM Stack

All board enablement packages ship as GPG-signed RPMs via [`repo.code002.xyz`](https://repo.code002.xyz):

- **Kernel & DTB**: `kernel-chromaos-7.4.0~rc6-3.fc45` (`7.4.0-rc6-piano-chromaos`), `sm8750-xiaomi-piano-desktop.dtb`, Adreno 830 DRM, WCN7860 Wi-Fi 7 / Bluetooth, UCM2 audio, `piano-touchd`, and ChromaOS Plymouth splash
- **Graphics / Compute**: **Mesa ChromaVK `27.0.0-17.chromaos`** (`mesa-vulkan-drivers`, `mesa-dri-drivers`, `mesa-libEGL`, `mesa-libGL`, `mesa-libgbm`, `mesa-libOpenCL` RustiCL)
- **Hardware Video**: `chromaos-vaapi-iris-1.1.0-4` (Qualcomm Iris V4L2 M2M VA-API)
- **Sensors & Ergonomics**: `chromaos-libssc-0.4.4-1`, `chromaos-hexagonrpc-0.5.0-2`, `chromaos-iio-sensor-proxy-3.9-11` (ADSP auto-rotate), `plasma-keyboard` Wayland OSK auto-popup, and ChromaOS branding
- **Base & OOBE**: `chromaos-release-45-11`, `chromaos-desktop-config-45-9`, `chromaos-firstboot-1.0-6`

## Infrastructure Sponsor

Special thanks to [**Jtti**](https://www.jtti.cc) for generously sponsoring the Hong Kong cloud server infrastructure powering ChromaOS 45's signed RPM / DNF repositories ([`repo.code002.xyz`](https://repo.code002.xyz)) and official website.

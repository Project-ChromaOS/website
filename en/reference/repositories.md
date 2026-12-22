# Open-Source Repositories & Official Mirror

All components live under [`github.com/Project-ChromaOS`](https://github.com/Project-ChromaOS) with automated CI verification.

| Repository / Service | Stack | Description |
| --- | --- | --- |
| [`OS`](https://github.com/Project-ChromaOS/OS) | Fedora 45 / RPM | Standalone ARM64 Linux distro (`dnf5`, KDE Plasma 6 / GNOME Wayland & OOBE releases) |
| [`Mesa-Chromaos`](https://github.com/Project-ChromaOS/Mesa-Chromaos) | Mesa 27.0 / Vulkan 1.4 | ChromaVK Vulkan 1.4 driver and Mesa 27.0 stack tuned for Adreno 830 |
| [`repo.code002.xyz`](https://repo.code002.xyz) | GPG-signed DNF | Official signed RPM package mirror (shared `aarch64` & board packages) |
| [`build`](https://github.com/Project-ChromaOS/build) | Bash / Python | Unified multi-device meta-builder (`./compile.sh`) and Docker workspace |
| [`ChromaOS`](https://github.com/Project-ChromaOS/ChromaOS) | Python / C | Universal static `initramfs`, ELF/ARC++ patchers & GPT/ESP verifier |
| [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) | EDK2 / Visor | Non-destructive `Mu-Silicium` + key `selector` + Visor boot package |
| [`linux-chromaos`](https://github.com/Project-ChromaOS/linux-chromaos) | Linux 7.4-rc6 | Near-mainline ARM64 kernel tree, SM8750 / `piano` DTS & layered Kconfig |
| [`firmware`](https://github.com/Project-ChromaOS/firmware) | YAML / Python | Deduplicated shared `/lib/firmware` repository |
| [`cros-container`](https://github.com/Project-ChromaOS/cros-container) | Python / Shell | KVM-free Debian 13 container daemon with `xwayland-run` and Vulkan passthrough |
| [`device-xiaomi-piano`](https://github.com/Project-ChromaOS/device-xiaomi-piano) | Device BSP | Reference BSP, configs, and hardware daemons for Xiaomi Pad 8 Pro (`piano`) |
| [`docs`](https://github.com/Project-ChromaOS/docs) | EN / 简体中文 | Architecture handbook, multi-device porting guide & troubleshooting |
| [`website`](https://github.com/Project-ChromaOS/website) | VitePress / Vue 3 | Official Project ChromaOS documentation & landing site (`code002.xyz`) |

## Infrastructure Sponsor & Compliance

- **Sponsor**: Special thanks to [**Jtti**](https://www.jtti.cc) for generously sponsoring the Hong Kong cloud server powering [`repo.code002.xyz`](https://repo.code002.xyz) and `code002.xyz`.
- **License**: Released under [**MITNC-1.0**](https://github.com/Project-ChromaOS/website/blob/main/LICENSE). Zero proprietary third-party OS images are stored or redistributed.

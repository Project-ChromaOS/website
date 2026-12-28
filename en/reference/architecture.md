# Architecture & Boot Sequence

Project ChromaOS decouples desktop userland from mobile board enablement, supporting both the standalone **ChromaOS 45 (Fedora 45 ARM64)** distribution and the universal portability layer for openFyde / unmodified VMware ARM64 images.

## Layered Design

| Layer | Component | Responsibility |
| --- | --- | --- |
| **Orchestrator** | [`build`](https://github.com/Project-ChromaOS/build) | Single `./compile.sh` entrypoint, Docker workspace, `TASK=new-board` / `TASK=validate` |
| **Distribution** | [`OS`](https://github.com/Project-ChromaOS/OS) | Fedora 45 `aarch64` rootfs, KDE Plasma 6 / GNOME Wayland, and OOBE releases |
| **Graphics Stack** | [`Mesa-Chromaos`](https://github.com/Project-ChromaOS/Mesa-Chromaos) | ChromaVK Vulkan 1.4 driver (DXR 1.2, Mesh Shader, `VK_CHROMA_prism`) and Adreno 830-tuned Mesa 27.0 |
| **PRISM K2 / Gaming** | [`Prism`](https://github.com/Project-ChromaOS/Prism) / `chromaos-gaming` | Prism K2 Flash-400K / Pro-600k weights, Track B 2×–4× FG bridge, Chroma Gaming launcher & HUD |
| **Core Builder** | [`ChromaOS`](https://github.com/Project-ChromaOS/ChromaOS) | Static ARM64 `initramfs`, runtime ELF/ARC++ patchers, `soc/` GPU profiles |
| **Firmware Pool** | [`firmware`](https://github.com/Project-ChromaOS/firmware) | Deduplicated `common/`, `wlan/`, `soc/`, and board `/lib/firmware` sets |
| **Kernel** | [`linux-chromaos`](https://github.com/Project-ChromaOS/linux-chromaos) | Near-mainline kernel sources, DTS files, layered `.config` fragments |
| **Bootloader** | [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) | `Mu-Silicium` + key `selector` + **Visor** boot manager |
| **Native Container** | [`cros-container`](https://github.com/Project-ChromaOS/cros-container) | KVM-free namespace Debian 13 container daemon replacing `crosvm` |
| **Board Package** | `device_<vendor>/<codename>` | Per-vendor repo with `device.yaml`, kernel/DTB/modules, UCM2 audio, touch & tuning services |

## Dual-Boot Sequence (Loopback Mode)

1. **ABL → `boot.img` (`selector`)**: Stock bootloader loads `boot_a`/`boot_b`. With no key held, `selector` launches embedded Mu-Silicium UEFI; Volume Down boots `fastboot`, Volume Up enters Recovery.
2. **UEFI → Visor (`EFI/BOOT/BOOTAA64.EFI`)**: Scans `/loader/entries/*.conf` on the FAT32 `ESP` partition alongside `android.conf`.
3. **Kernel → `initramfs`**: Evaluates `chroma.*` parameters from `/proc/cmdline`, locates the host partition (`linux`, `win_data`, `userdata`, etc.), mounts the loopback image, and switches root.
4. **Userspace & Acceleration**: Brings up board daemons, `drm/msm` + ChromaVK / Turnip, `chromaos-vaapi-iris`, and `libssc` auto-rotation.

## `initramfs` Kernel Parameters

| Parameter | Default | Description |
| --- | --- | --- |
| `chroma.rootdev=` | *(unset)* | Direct root partition mode (e.g. `PARTLABEL=ROOT-A`) |
| `chroma.partlabel=` | Auto-scan | Host partition GPT `PARTNAME` (`linux`, `win_data`, `userdata`, etc.) |
| `chroma.partuuid=` | *(unset)* | Explicit host partition GPT `PARTUUID` |
| `chroma.fstype=` | `auto` | Host filesystem (`ntfs3` / `ext4` / `f2fs` / `exfat` / `vfat`) |
| `chroma.img=` | Auto-scan | Image path inside host partition (e.g. `/chromaos/chromaos-fedora.img`) |
| `chroma.rootpart=` | `3` | Root partition index inside loopback image (`loop.max_part=15` required) |
| `chroma.wait=` | `15` | Timeout waiting for block/loop device nodes (`1..120` s) |

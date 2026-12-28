# Build Distro & Portability Images

Project ChromaOS maintains two complementary build tracks usable on **Ubuntu 24.04 / Debian / WSL2**.

::: code-group

```sh [Build ChromaOS 45 (OS)]
git clone https://github.com/Project-ChromaOS/OS.git && cd OS

# List supported boards and editions
./build.sh --list-boards
./build.sh --list-editions

# 1. Validate board & assets
./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=validate

# 2. Build local ChromaOS RPMs + DNF metadata
./build.sh BOARD=xiaomi-piano TASK=rpm

# 3. Bootstrap Fedora 45 aarch64 rootfs (or DESKTOP=gnome)
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=rootfs

# 4. Pack lossless dual-boot loopback release (or MODE=raw for GPT disk)
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde MODE=loopback --gzip TASK=image

# 5. Offline verification
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=verify
```

```sh [Portability Build (build)]
git clone https://github.com/Project-ChromaOS/build.git && cd build

./compile.sh BOARD=xiaomi-piano TASK=sync
./compile.sh BOARD=xiaomi-piano TASK=validate
sudo ./compile.sh BOARD=xiaomi-piano TASK=image VMWARE=/path/to/chromiumos.vmdk MODE=loopback SIZE_GB=20
sudo ./compile.sh BOARD=xiaomi-piano TASK=verify
```

:::

## Output Modes

| Mode | Artifacts | Target |
| --- | --- | --- |
| `loopback` | `esp/` boot files + `chromaos-fedora.img` or `fydeos.img` | Lossless Visor dual-boot alongside stock Android / HyperOS |
| `raw` | Single GPT disk image (`ESP` + rootfs) | USB drive, SD card, or dedicated block device |
| `both` | Both `loopback` and `raw` | Multi-target releases |

## Notes

- Building **ChromaOS 45** (`Project-ChromaOS/OS`) requires sibling checkouts of `device_xiaomi/` (with `piano/`) and `firmware/`.
- Pass `PROFILE=gaming` to `OS/build.sh` to include `vulkan-tools`, `mangohud`, `gamemode`, `gamescope`, `waydroid`, and `fex-emu`.
- No proprietary third-party OS images are stored or redistributed in Project ChromaOS repositories.

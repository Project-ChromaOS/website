# New Device Porting Guide

This guide summarizes how to port **Project ChromaOS** to a new ARM64 Android tablet or smartphone. See [`Project-ChromaOS/docs`](https://github.com/Project-ChromaOS/docs) for the full handbook.

## 1. Scaffold Board Repository

From a workspace containing `build/`, `ChromaOS/`, and `firmware/`:

```sh
./build/compile.sh TASK=new-board \
  --vendor <vendor> \
  --codename <codename> \
  --soc <soc> \
  --gpu-profile generic-drm \
  --kver 7.4.0-<codename>
```

This creates:

1. `device-<vendor>-<codename>/` (`device.yaml`, `flash.sh`, overlay layout)
2. `build/boards/<vendor>-<codename>.yaml`

## 2. Kernel & Required Configs (`linux-chromaos`)

Use `scripts/package-chroma.sh` to merge layered Kconfig fragments and bundle `Image`, `.dtb`, and `modules.tar.zst`:

```sh
bash scripts/package-chroma.sh \
  --device-dir ../device-<vendor>-<codename> \
  --dtb qcom/<board>.dtb \
  --configs "sm8750-desktop.config <board>.config"
```

### Key Kernel Options

- **Early root & loopback (`=y` built-in)**: storage controller & PHY (e.g. `CONFIG_SCSI_UFSHCD=y`, `CONFIG_SCSI_UFS_QCOM=y`, `CONFIG_PHY_QCOM_QMP_UFS=y`), host filesystem (`CONFIG_EXT4_FS=y`, plus `CONFIG_NTFS3_FS=y` / `CONFIG_F2FS_FS=y` as needed), `CONFIG_BLK_DEV_LOOP=y`, `CONFIG_BLK_DEV_RAM=y`, and display clock/panel drivers.
- **Android container (`ARC++`)**: `CONFIG_ANDROID_BINDERFS=y`, `CONFIG_DRM_VKMS=m`, `CONFIG_PSI=y`, and required netfilter/tc modules.
- **Sleep & power**: disable `CRYPTO_DEV_QCE` on `sm8750` (prevents CX collapse); enable `CONFIG_HOTPLUG_PCI_PCIE=y` if PCIe fails to exit D0 across `s2idle`.

## 3. Boot Manager & GPU Profile

- **`boot.bootmgr: external` (recommended dual-boot)**: uses `UEFI-ChromaOS` (`Mu-Silicium` + `selector` + Visor) without replacing vendor `uefi_a` / `dtbo_a`.
- **`boot.bootmgr: systemd-boot`**: standalone UEFI or `--mode raw` disk images.
- **`gpu_profile`**: `qcom-adreno` for Snapdragon (`drm/msm` + Turnip / ChromaVK); `generic-drm` for initial bring-up or non-Qualcomm SoCs.

## 4. Troubleshooting Quick Reference

| Symptom | Check |
| --- | --- |
| `Timed out waiting for /dev/loop0p3` | Verify `loop.max_part=15` in cmdline and `CONFIG_BLK_DEV_LOOP=y` |
| `Timed out waiting for host partition` | Confirm built-in storage/filesystem drivers or pass explicit `chroma.partlabel=` |
| Black screen / UI restart loop | Check `boot.early_modules`, `boot.drm_wait_paths` (`/dev/dri/renderD128`), and `gpu_profile` |
| Unresponsive touch | SPI THP panels like `piano` need a userspace `uinput` daemon (`piano-touchd`) |

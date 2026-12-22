# 新设备移植指南

本文档概述如何为一台新的 ARM64 安卓平板或手机完成 **Project ChromaOS** 适配。完整英文/中文手册见 [`Project-ChromaOS/docs`](https://github.com/Project-ChromaOS/docs)。

## 一、初始化板级仓库

在包含 `build/`、`ChromaOS/`、`firmware/` 的工作目录下运行：

```sh
./build/compile.sh TASK=new-board \
  --vendor <vendor> \
  --codename <codename> \
  --soc <soc> \
  --gpu-profile generic-drm \
  --kver 7.4.0-<codename>
```

命令会生成：

1. `device-<vendor>-<codename>/`（含 `device.yaml`、`flash.sh` 与叠加目录）
2. `build/boards/<vendor>-<codename>.yaml`（统一构建配方）

## 二、内核适配与关键配置（`linux-chromaos`）

使用 `scripts/package-chroma.sh` 合并多层 Kconfig fragment 并打包 `Image`、`.dtb` 与 `modules.tar.zst`：

```sh
bash scripts/package-chroma.sh \
  --device-dir ../device-<vendor>-<codename> \
  --dtb qcom/<board>.dtb \
  --configs "sm8750-desktop.config <board>.config"
```

### 必备内核选项

- **早期根设备与环回启动（内建 `=y`）**：存储控制器与 PHY（例如 `CONFIG_SCSI_UFSHCD=y`、`CONFIG_SCSI_UFS_QCOM=y`、`CONFIG_PHY_QCOM_QMP_UFS=y`）、宿主文件系统（`CONFIG_EXT4_FS=y`，以及按需开启 `CONFIG_NTFS3_FS=y` / `CONFIG_F2FS_FS=y`）、环回设备（`CONFIG_BLK_DEV_LOOP=y`、`CONFIG_BLK_DEV_RAM=y`）与显示时钟/背光驱动。
- **Android 容器（`ARC++`）**：`CONFIG_ANDROID_BINDERFS=y`、`CONFIG_DRM_VKMS=m`、`CONFIG_PSI=y` 及完整 netfilter/tc 模块。
- **休眠与功耗**：在 `sm8750` 上需关闭 `CRYPTO_DEV_QCE`（避免阻止 CX collapse），PCIe 控制器如在 `s2idle` 无法退出 D0 需开启 `CONFIG_HOTPLUG_PCI_PCIE=y`。

## 三、`device.yaml` 与引导/GPU 模式

- **`boot.bootmgr: external`（推荐双启动）**：如 [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS)，通过向 `boot_a`/`boot_b` 注入 `selector` 启动 Visor，不覆盖原厂 `uefi_a` / `dtbo_a`。
- **`boot.bootmgr: systemd-boot`**：用于独立 UEFI 或 `--mode raw` 整盘镜像。
- **`gpu_profile`**：高通平台选择 `qcom-adreno`（开源 `drm/msm` + Mesa Turnip/ChromaVK）；其他平台先使用 `generic-drm`。

## 四、常见问题速查

| 现象 | 排查方向 |
| --- | --- |
| `Timed out waiting for /dev/loop0p3` | 检查 cmdline 的 `loop.max_part=15` 与内核 `CONFIG_BLK_DEV_LOOP=y` |
| `Timed out waiting for host partition` | 确认存储驱动与宿主文件系统已内建，或显式指定 `chroma.partlabel=` |
| 黑屏或 UI 反复重启 | 检查 `boot.early_modules`、`boot.drm_wait_paths`（如 `/dev/dri/renderD128`）与 `gpu_profile` |
| 触控无响应 | 例如 `piano` 的 SPI THP 面板需搭配用户态守护进程 `piano-touchd`（`uinput`） |

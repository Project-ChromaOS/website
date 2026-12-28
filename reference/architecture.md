# 分层架构与启动流程

Project ChromaOS 将上层桌面环境与设备板级启用解耦，同时支持独立的 **ChromaOS 45（Fedora 45 ARM64）** 发行版与面向 openFyde / VMware ARM64 镜像的通用移植构建层。

## 分层职责

| 层级 | 对应组件 | 职责 |
| --- | --- | --- |
| **编排层** | [`build`](https://github.com/Project-ChromaOS/build) | 统一 `./compile.sh` 入口、Docker 环境、`TASK=new-board` / `TASK=validate` |
| **发行版层** | [`OS`](https://github.com/Project-ChromaOS/OS) | Fedora 45 `aarch64` 根文件系统、KDE Plasma 6 / GNOME Wayland 与 OOBE 打包 |
| **图形与计算层** | [`Mesa-Chromaos`](https://github.com/Project-ChromaOS/Mesa-Chromaos) | ChromaVK Vulkan 1.4 驱动（DXR 1.2、Mesh Shader、`VK_CHROMA_prism`）与 Mesa 27.0 栈 |
| **PRISM K2 / 游戏层** | [`Prism`](https://github.com/Project-ChromaOS/Prism) / `chromaos-gaming` | Prism K2 Flash-400K / Pro-600k 超分权重、Track B 2×–4× 帧生成桥接、Chroma Gaming 与 HUD |
| **核心移植层** | [`ChromaOS`](https://github.com/Project-ChromaOS/ChromaOS) | 静态 ARM64 `initramfs`、ELF/启动/ARC++ 运行时修补器、`soc/` GPU 配置 |
| **共享固件池** | [`firmware`](https://github.com/Project-ChromaOS/firmware) | 去重管理的 `common/`、`wlan/`、`soc/` 与板级 `/lib/firmware` 集合 |
| **内核层** | [`linux-chromaos`](https://github.com/Project-ChromaOS/linux-chromaos) | 近主线内核树、DTS 设备树、分层 `.config` 与打包脚本 |
| **引导层** | [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) | `Mu-Silicium` + 按键 `selector` + **Visor** 启动管理器 |
| **原生容器层** | [`cros-container`](https://github.com/Project-ChromaOS/cros-container) | 无 KVM 的命名空间 Debian 13 容器守护进程（替代 `crosvm`） |
| **板级仓库** | `device_<vendor>/<codename>` | 按厂商汇总仓库，内含 `device.yaml`、内核/DTB/模块、UCM2 音频、触控与系统调优服务 |

## 双启动引导链路（Loopback 模式）

1. **ABL → `boot.img` (`selector`)**：原厂引导程序加载 `boot_a`/`boot_b`。未按音量键时跳转内嵌 Mu-Silicium UEFI；音量减进入 `fastboot`，音量加进入 Recovery。
2. **UEFI → Visor (`EFI/BOOT/BOOTAA64.EFI`)**：扫描 FAT32 `ESP` 分区下的 `/loader/entries/*.conf`，与 `android.conf` 并存呈现启动菜单。
3. **Kernel → `initramfs`**：解析 `/proc/cmdline` 中的 `chroma.*` 参数，定位宿主分区（`linux`、`win_data`、`userdata` 等）并挂载环回镜像切换根文件系统。
4. **用户态与硬件加速**：加载板级驱动、`drm/msm` + ChromaVK / Turnip、`chromaos-vaapi-iris` 与 `libssc` 自动旋转服务。

## `initramfs` 常用启动参数

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `chroma.rootdev=` | *(未设置)* | 直接根分区模式（如 `PARTLABEL=ROOT-A`） |
| `chroma.partlabel=` | 自动扫描 | 宿主分区 GPT `PARTNAME`（如 `linux`、`win_data`、`userdata`） |
| `chroma.partuuid=` | *(未设置)* | 显式指定宿主分区 GPT `PARTUUID` |
| `chroma.fstype=` | `auto` | 宿主分区文件系统（`ntfs3` / `ext4` / `f2fs` / `exfat` / `vfat`） |
| `chroma.img=` | 自动扫描 | 宿主分区内的镜像路径（如 `/chromaos/chromaos-fedora.img`） |
| `chroma.rootpart=` | `3` | Loopback 镜像内的根分区编号（需配合 `loop.max_part=15`） |
| `chroma.wait=` | `15` | 等待块设备或 loop 节点出现的超时秒数（`1..120`） |

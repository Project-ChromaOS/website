# 开源仓库与官方软件源

所有组件均在 [`github.com/Project-ChromaOS`](https://github.com/Project-ChromaOS) 组织下按职责拆分解耦，并配有自动化 CI 检查。

| 仓库 / 服务 | 技术栈 | 说明 |
| --- | --- | --- |
| [`OS`](https://github.com/Project-ChromaOS/OS) | Fedora 45 / RPM | 独立 ARM64 Linux 发行版（`dnf5`、KDE Plasma 6 / GNOME Wayland、Chroma Gaming / HUD 与 OOBE 发布） |
| [`Mesa-Chromaos`](https://github.com/Project-ChromaOS/Mesa-Chromaos) | Mesa 27.0 / Vulkan 1.4 | ChromaVK Vulkan 1.4 驱动（DXR 1.2 光追、Mesh Shader、`VK_CHROMA_prism` K2 超分与 2×–4× 插帧） |
| [`Prism`](https://github.com/Project-ChromaOS/Prism) | C / Hexagon HVX | `VK_CHROMA_prism` 头文件、Hexagon V79 NPU 守护进程 `prismd` 与实机测试工具 |
| [`Prism K2 Flash-400K`](https://huggingface.co/mycode002/Prism-K2-Flash-400K) | FP16 / PRSN v7 (GPL-3.0) | 默认高帧 2×2 子像素 HR 神经网络超分权重（367K，0.70 MB，Adreno 830 隔帧 3.37–5.18 ms） |
| [`Prism K2 Pro-600k`](https://huggingface.co/mycode002/Prism-K2-Pro-600K) | FP16 / PRSN v6 (GPL-3.0) | 旗舰画质 2×2 子像素 HR 神经网络超分权重（593K，1.13 MB，1.5×/2.0× 高锐度画质） |
| [`repo.code002.xyz`](https://repo.code002.xyz) | GPG-signed DNF | 官方签名 RPM 软件包镜像仓库（公共 `aarch64` 与机型包） |
| [`build`](https://github.com/Project-ChromaOS/build) | Bash / Python | 统一多设备元构建系统（`./compile.sh`）与 Docker 构建环境 |
| [`ChromaOS`](https://github.com/Project-ChromaOS/ChromaOS) | Python / C | 通用静态 `initramfs`、ELF/ARC++ 动态修补器与 GPT/ESP 校验器 |
| [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) | EDK2 / Visor | 基于 `Mu-Silicium` 与按键 `selector` 的无损双系统 UEFI 引导包 |
| [`linux-chromaos`](https://github.com/Project-ChromaOS/linux-chromaos) | Linux 7.4-rc6 | 近主线 ARM64 内核树、SM8750 / `piano` DTS 与分层 Kconfig |
| [`firmware`](https://github.com/Project-ChromaOS/firmware) | YAML / Python | 按芯片组与板型去重管理的共享 `/lib/firmware` 仓库 |
| [`cros-container`](https://github.com/Project-ChromaOS/cros-container) | Python / Shell | 无需 KVM 的 Debian 13 容器守护进程，含 `xwayland-run` 与 Vulkan 直通 |
| [`device_xiaomi`](https://github.com/Project-ChromaOS/device_xiaomi) | Device BSP | 小米设备树仓库 — 含小米平板 8 Pro（`piano/ sm8750`）参考板级配置与硬件守护工具 |
| [`device_samsung`](https://github.com/Project-ChromaOS/device_samsung) | Device BSP | 三星设备树仓库（按 `<codename>/` 目录提交，欢迎 `gts7fewifi/` 等社区 PR） |
| [`docs`](https://github.com/Project-ChromaOS/docs) | EN / 简体中文 | 完整架构解析、多设备移植手册与故障排查文档 |
| [`website`](https://github.com/Project-ChromaOS/website) | VitePress / Vue 3 | Project ChromaOS 官方网站与文档站点（`code002.xyz`） |

## 基础设施赞助与合规

- **赞助致谢**：特别感谢 [**Jtti**](https://www.jtti.cc) 慷慨赞助香港云服务器基础设施，支撑 [`repo.code002.xyz`](https://repo.code002.xyz) 与 `code002.xyz`。
- **许可与声明**：相关代码采用 [**GPL-3.0**](https://github.com/Project-ChromaOS/website/blob/main/LICENSE) 许可协议发布；仓库内不包含或二次分发任何专有第三方系统镜像。

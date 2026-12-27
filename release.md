# ChromaOS 45 OOBE（Xiaomi Pad 8 Pro / `piano`）

首个通过真机验证的 **Fedora 45 `aarch64`** 循环镜像发行版，内置 GPU 加速 QtQuick / Wayland 开机向导（`chromaos-firstboot`），联网即可选择安装 **KDE Plasma 6**、**GNOME** 或精简环境。

<ReleaseInfo />

::: warning 前置要求（请先安装 UEFI）
请先安装任意适用于 **Xiaomi Pad 8 Pro (`piano`)** 的 UEFI（如 [`Project-ChromaOS/UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS)）。
如果你不会安装 UEFI，请直接将本页面或仓库链接发送给你的 **AI Agent** 工具协助完成安装与部署。
:::

## 发行资产与校验值

| 资产文件名 | 体积 / 说明 |
| --- | --- |
| `chromaos-45-xiaomi-piano-oobe-20261222.tar.gz` | `717.2 MiB` 压缩包（`24 GiB` 稀疏 ext4 镜像 + ESP 启动文件） |
| `SHA256SUMS.txt` | `112 B` 校验清单 |

点击复制完整 SHA256：<CopyChip value="43f203e30a1b35dc5e6922c687875797911a0bbb12e77ae2ee98bf402c756d30" label="43f203e30a1b35dc5e6922c687875797911a0bbb12e77ae2ee98bf402c756d30" copied-label="已复制 SHA256" />

## 核心亮点与最新签名 RPM 栈

所有硬件适配、图形驱动与游戏组件均封装为 GPG 签名 RPM，通过 [`repo.code002.xyz`](https://repo.code002.xyz) 持续推送更新（已安装系统执行 `sudo dnf upgrade --refresh` 即可升级到以下最新版）：

- **图形、光追与 PRISM K2 驱动**：**Mesa ChromaVK `27.0.0-34.chromaos`**（`mesa-vulkan-drivers`、`mesa-dri-drivers`、`mesa-libEGL`、`mesa-libGL`、`mesa-libgbm`、`mesa-libOpenCL` RustiCL），完整支持 Vulkan 1.4、DXR 1.2 光追、Mesh Shader、DGC、**`VK_CHROMA_prism`（PRSN v6/v7 True 2×2 Sub-Pixel HR 超分 + Track B 真实引擎运动矢量 & HUD-less 2×–4× 帧生成）**
- **PRISM K2 开源神经网络权重与 NPU 守护**：`chromaos-prism-2.0.0-1`（内置 GPL-3.0 开源 [**Prism K2 Flash-400K**](https://huggingface.co/mycode002/Prism-K2-Flash-400K) 0.70 MB 与 [**Prism K2 Pro-600k**](https://huggingface.co/mycode002/Prism-K2-Pro-600K) 1.13 MB、Hexagon V79 `prismd` 及持久化 `2000 ms` GPU hangcheck 服务）+ `chromaos-prism-ffx-1.0.0-1`（DX12 FidelityFX FG Track B 桥接层）
- **游戏控制面板与实时监控**：`chromaos-gaming-1.2.0-1`（Chroma Gaming 一键 `K2-Flash / K2 Pro 1280p·2×` 预设、超分分辨率、FEX 调优与 GPU 频控）+ `chromaos-hud-1.1.0-2`（实时 FPS、帧延迟、1% Low 与 DDR 频率小飞机）
- **内核与设备树**：`kernel-chromaos-7.4.0~rc6-3.fc45`（`7.4.0-rc6-piano-chromaos`）、`sm8750-xiaomi-piano-desktop.dtb`、Adreno 830 DRM、WCN7860 Wi-Fi 7 / 蓝牙、UCM2 音频、`piano-touchd` 与 ChromaOS Plymouth 启动画面
- **视频硬解与传感器**：`chromaos-vaapi-iris-1.1.0-4`（Qualcomm Iris V4L2 M2M VA-API）、`chromaos-libssc-0.4.4-1`、`chromaos-hexagonrpc-0.5.0-2`、`chromaos-iio-sensor-proxy-3.9-11`（ADSP 自动旋转）
- **系统与向导**：`chromaos-release-45-15`、`chromaos-desktop-config-45-10`、`chromaos-firstboot-1.0-9`、`chromaos-steam-arm64-1.0.0-1`

## 在线升级（已安装 ChromaOS 45）

```bash
sudo dnf upgrade --refresh
```

> `chromaos-prism-2.0.0-1` 已自动关联推荐 `chromaos-gaming`，升级时会自动装上最新 Chroma Gaming 面板；如首次单独安装可执行 `sudo dnf install chromaos-prism chromaos-gaming chromaos-hud`。

## 基础设施赞助

特别感谢 [**Jtti**](https://www.jtti.cc) 慷慨赞助香港云服务器基础设施，为 ChromaOS 45 官方签名 RPM / DNF 软件源（[`repo.code002.xyz`](https://repo.code002.xyz)）与官网提供稳定支持。

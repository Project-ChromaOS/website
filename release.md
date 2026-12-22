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

## 核心亮点与签名 RPM 栈

所有硬件适配与驱动均封装为 GPG 签名 RPM，通过 [`repo.code002.xyz`](https://repo.code002.xyz) 持续提供更新：

- **内核与设备树**：`kernel-chromaos-7.4.0~rc6-3.fc45`（`7.4.0-rc6-piano-chromaos`）、`sm8750-xiaomi-piano-desktop.dtb`、Adreno 830 DRM、WCN7860 Wi-Fi 7 / 蓝牙、UCM2 音频、`piano-touchd` 与 ChromaOS Plymouth 启动画面
- **图形与计算**：**Mesa ChromaVK `27.0.0-17.chromaos`**（`mesa-vulkan-drivers`、`mesa-dri-drivers`、`mesa-libEGL`、`mesa-libGL`、`mesa-libgbm`、`mesa-libOpenCL` RustiCL）
- **视频硬解编码**：`chromaos-vaapi-iris-1.1.0-4`（Qualcomm Iris V4L2 M2M VA-API）
- **传感器与桌面体验**：`chromaos-libssc-0.4.4-1`、`chromaos-hexagonrpc-0.5.0-2`、`chromaos-iio-sensor-proxy-3.9-11`（ADSP 自动旋转）、`plasma-keyboard` Wayland 屏幕键盘自动唤起与 ChromaOS 系统标识
- **系统与向导**：`chromaos-release-45-11`、`chromaos-desktop-config-45-9`、`chromaos-firstboot-1.0-6`

## 基础设施赞助

特别感谢 [**Jtti**](https://www.jtti.cc) 慷慨赞助香港云服务器基础设施，为 ChromaOS 45 官方签名 RPM / DNF 软件源（[`repo.code002.xyz`](https://repo.code002.xyz)）与官网提供稳定支持。

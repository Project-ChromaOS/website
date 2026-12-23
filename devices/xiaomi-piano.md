# Xiaomi Pad 8 Pro (`piano` / SM8750)

::: tip 协作编辑设备 Wiki（类 postmarketOS）
本机硬件矩阵与更多社区设备已同步上线 [**ChromaOS Wiki 设备总表**](https://code002.xyz/wiki/index.php/Devices)（[**Xiaomi Pad 8 Pro 词条**](https://code002.xyz/wiki/index.php/Xiaomi_Pad_8_Pro_(xiaomi-piano))）。登录 **GitHub** 账号即可直接编辑与补充新设备。
:::

**Xiaomi Pad 8 Pro (`piano`)** 是 Project ChromaOS 与 **ChromaOS 45** 的首发参考平台，搭载高通骁龙 8 至尊版（SM8750），完全基于近主线 **Linux `7.4.0-rc6`** 与开源用户态图形、编解码和传感器驱动栈，不依赖下游闭源 `kgsl-3d0`。

## 硬件支持矩阵

| 子系统 | 硬件 / 芯片 | 内核驱动与用户态软件包 | 状态 |
| --- | --- | --- | --- |
| **SoC / CPU** | Qualcomm SM8750 (Snapdragon 8 Elite) | `arm64`、`cpuidle.governor=teo`、内置 UFS 启动 | 正常 |
| **GPU / Compute** | Adreno 830 (`3d00000.gpu`) | `drm/msm` + `mesa-*-27.0.0-17.chromaos` (ChromaVK / RustiCL) | 正常 |
| **显示与触控** | Novatek NT36532 双 DSI + `spi1.0` THP | `panel-novatek-nt36532` (3200×2136 @ 144 Hz) + `piano-touchd` | 正常 |
| **视频硬解编码** | Qualcomm Iris VPU35 | `qcom_iris` + `chromaos-vaapi-iris-1.1.0-4` (H.264/HEVC/VP9) | 正常 |
| **音频** | ADSP Q6APM + 4× FS19xx | `snd_soc_sc8280xp` + 四扬声器 ALSA UCM2 | 正常 |
| **传感器与旋转** | ADSP Sensor Core (Service 400) | `chromaos-libssc-0.4.4-1` + `chromaos-iio-sensor-proxy-3.9-11` | 正常 |
| **Wi-Fi 7 / BT** | Qualcomm WCN7860 hw2.0 (`17cb:110e`) | `ath12k_wifi7_pci` + `hci_uart` (QCA) | 正常 |
| **外设与桌面交互** | Nanosic WN8030 + USB-C DP AltMode | `hid_nanosic_wn8030`、`pmic_glink_altmode`、`plasma-keyboard` | 正常 |

## 实机截图与基准测试

全部画面均运行于真机本地，无云电脑或远程串流。点击任意截图可放大查看并使用左右方向键切换：

<ShowcaseGallery />

### 实测基准数据

| 测试项目 | 实测结果 | 环境 / 备注 |
| --- | --- | --- |
| `vkmark 2025.01` | **25,134** | Wayland · Adreno 830v1 · Linux 7.4.0-rc6（Vertex `26,719 FPS` / Gouraud `23,608 FPS`） |
| `FurMark 2.11 (VK) 1080p` | **34.7–36 FPS** | 60s 1080p 基准 `1,980` 分 · Turnip Vulkan 1.4.370 · `1100 MHz` |
| PC 游戏（Xwayland / Proton ARM64） | **37.9 / 38.3 / 43.5 FPS** | 生化危机 9（`-25.0W`）/ 赛博朋克 2077（`-21.9W`）/ 剑星（`-23.2W`） |

## 关联仓库

- [`device-xiaomi-piano`](https://github.com/Project-ChromaOS/device-xiaomi-piano) — 板级配置、`piano-touchd`、`udev` 与 ALSA UCM2
- [`UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS) — `Mu-Silicium` + `selector` + Visor 引导包
- [`OS` (Release `v45-20261222`)](/release) — 最新预编译 OOBE 发行版镜像

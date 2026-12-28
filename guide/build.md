# 从源码构建发行版与移植包

Project ChromaOS 维护两条互补构建路线，可在 **Ubuntu 24.04 / Debian / WSL2** 环境下执行。

::: code-group

```sh [构建 ChromaOS 45 (OS)]
git clone https://github.com/Project-ChromaOS/OS.git && cd OS

# 查看支持的板型与版本
./build.sh --list-boards
./build.sh --list-editions

# 1. 校验板级配置与资产
./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=validate

# 2. 构建本地 ChromaOS RPM 软件包与 DNF 元数据
./build.sh BOARD=xiaomi-piano TASK=rpm

# 3. 引导 Fedora 45 aarch64 根文件系统（可选 DESKTOP=gnome）
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=rootfs

# 4. 打包无损双启动 loopback 镜像（或使用 MODE=raw 输出整盘 GPT 镜像）
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde MODE=loopback --gzip TASK=image

# 5. 离线校验
sudo ./build.sh BOARD=xiaomi-piano DESKTOP=kde TASK=verify
```

```sh [通用移植构建 (build)]
git clone https://github.com/Project-ChromaOS/build.git && cd build

./compile.sh BOARD=xiaomi-piano TASK=sync
./compile.sh BOARD=xiaomi-piano TASK=validate
sudo ./compile.sh BOARD=xiaomi-piano TASK=image VMWARE=/path/to/chromiumos.vmdk MODE=loopback SIZE_GB=20
sudo ./compile.sh BOARD=xiaomi-piano TASK=verify
```

:::

## 构建产物模式

| 模式 | 输出内容 | 适用场景 |
| --- | --- | --- |
| `loopback` | `esp/` 启动文件 + `chromaos-fedora.img` 或 `fydeos.img` | 与原厂 Android / HyperOS 共存的无损 Visor 双启动 |
| `raw` | 单一 GPT 磁盘镜像（`ESP` + rootfs） | U 盘、SD 卡或独立块设备启动 |
| `both` | 同时输出 `loopback` 与 `raw` | 多目标分发与测试 |

## 常用构建说明

- 构建 **ChromaOS 45**（`Project-ChromaOS/OS`）时，同级目录需备齐 `device_xiaomi/`（含 `piano/`）与 `firmware/` 仓库。
- 需要 GPU 性能测试与游戏工具链时，可在 `OS/build.sh` 中附加 `PROFILE=gaming`（包含 `vulkan-tools`、`mangohud`、`gamemode`、`gamescope`、`waydroid`、`fex-emu`）。
- 本仓库不包含任何专有第三方系统镜像，通用移植脚本需用户自行提供合规开源目标镜像。

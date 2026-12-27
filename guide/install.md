# 安装 ChromaOS 45 OOBE（TWRP / Visor）

本文档说明如何在 **Xiaomi Pad 8 Pro (`piano`)** 上以无损双启动方式部署 `ChromaOS 45 OOBE`。

::: warning 第 0 步：先安装 UEFI
请先安装任意适用于 **Xiaomi Pad 8 Pro (`piano`)** 的 UEFI（如 [`Project-ChromaOS/UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS)）。
如果你不会安装，请直接将本页面或仓库链接发送给你的 **AI Agent** 工具协助完成部署。
:::

## 下载与校验

前往 [ChromaOS 45 OOBE 发布页](/release) 下载 `chromaos-45-xiaomi-piano-oobe-20261222.tar.gz` 与 `SHA256SUMS.txt`：

```sh
sha256sum -c SHA256SUMS.txt
```

## 解压与写入启动项（Recovery / TWRP）

1. 将宿主数据分区（例如 GPT 分区标签为 `linux` 的分区）挂载到 `/mnt/linux`，并**使用 `-S` 保留稀疏块**解压：

```sh
tar -Sxzf chromaos-45-xiaomi-piano-oobe-20261222.tar.gz -C /mnt/linux
```

2. 将 `esp/chromaos` 和引导项配置文件复制到 `ESP`（FAT32 / `vfat`）分区，并清理临时目录：

```sh
cp -r /mnt/linux/esp/chromaos /mnt/esp/
mkdir -p /mnt/esp/loader/entries
cp /mnt/linux/esp/loader/entries/chromaos-piano.conf /mnt/esp/loader/entries/
rm -rf /mnt/linux/esp /mnt/linux/SHA256SUMS.txt
```

::: tip 分区标签说明
默认引导项配置了 `chroma.partlabel=linux`。如果你将 `chromaos/chromaos-fedora.img` 放在 `win_data` 或 `userdata` 等其他分区，请同步修改 ESP 中 `/loader/entries/chromaos-piano.conf` 的 `chroma.partlabel=<PARTLABEL>`。
:::

## 首次启动与 OOBE

1. 重启平板进入 **Visor** 启动菜单，选择 **`Xiaomi Pad 8 Pro (ChromaOS 45 OOBE)`**。
2. 连接 Wi-Fi 后，在图形向导中选择桌面环境（KDE Plasma 6 / GNOME / Minimal）并完成在线安装。
3. 本机默认构建账户（仅用于从源码自建调试镜像时参考）：用户 `chroma` / 密码 `chromaos`，`root` / 密码 `chromaos`。

## 后续在线更新（含 Mesa ChromaVK 与 PRISM K2）

进入桌面后，只需在终端执行以下命令（或在 KDE Discover 中更新）即可从官方签名源获取最新 **Mesa ChromaVK `27.0.0-34`**、**Prism K2 Flash-400K / Pro-600k** 权重与 **Chroma Gaming** 面板：

```bash
sudo dnf upgrade --refresh
```

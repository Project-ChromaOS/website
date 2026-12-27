# Install ChromaOS 45 OOBE (TWRP / Visor)

This guide covers non-destructive dual-boot installation on **Xiaomi Pad 8 Pro (`piano`)**.

::: warning Step 0: Install UEFI First
Please install any compatible UEFI for **Xiaomi Pad 8 Pro (`piano`)** first (such as [`Project-ChromaOS/UEFI-ChromaOS`](https://github.com/Project-ChromaOS/UEFI-ChromaOS)).
If unsure how to install UEFI, send this page or repository URL to your **AI Agent** tool for assistance.
:::

## Download & Verify

Download `chromaos-45-xiaomi-piano-oobe-20261222.tar.gz` and `SHA256SUMS.txt` from the [ChromaOS 45 OOBE Release page](/en/release):

```sh
sha256sum -c SHA256SUMS.txt
```

## Extract & Stage Boot Files (Recovery / TWRP)

1. Mount your host data partition (e.g. GPT label `linux`) at `/mnt/linux` and extract **preserving sparse blocks (`-S`)**:

```sh
tar -Sxzf chromaos-45-xiaomi-piano-oobe-20261222.tar.gz -C /mnt/linux
```

2. Copy `esp/chromaos` and the boot entry config onto your FAT32 `ESP` partition, then clean up staging files:

```sh
cp -r /mnt/linux/esp/chromaos /mnt/esp/
mkdir -p /mnt/esp/loader/entries
cp /mnt/linux/esp/loader/entries/chromaos-piano.conf /mnt/esp/loader/entries/
rm -rf /mnt/linux/esp /mnt/linux/SHA256SUMS.txt
```

::: tip Partition Label Note
The default entry specifies `chroma.partlabel=linux`. If you placed `chromaos/chromaos-fedora.img` on `win_data` or `userdata`, update `chroma.partlabel=<PARTLABEL>` in `/loader/entries/chromaos-piano.conf`.
:::

## First Boot & OOBE

1. Reboot, select **`Xiaomi Pad 8 Pro (ChromaOS 45 OOBE)`** in **Visor**.
2. Connect to Wi-Fi and choose KDE Plasma 6, GNOME, or Minimal in the setup wizard.
3. Default source-build credentials (for reference when building debug images locally): user `chroma` / password `chromaos`, `root` / password `chromaos`.

## Keeping ChromaOS Updated (Mesa ChromaVK & PRISM K2)

Once booted into the desktop, pull the latest signed **Mesa ChromaVK `27.0.0-34`**, **Prism K2 Flash-400K / Pro-600k** weights, and **Chroma Gaming** panel at any time:

```bash
sudo dnf upgrade --refresh
```

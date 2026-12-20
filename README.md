<div align="center">

<img src="assets/G-paster-icon.png" width="88" alt="G-paster 图标" />

# G-paster

**复制、查找，再接着做。**

A local-first clipboard manager for macOS and Windows with searchable screenshots and reusable snippets.<br />
[English](README.en.md) · [贡献指南](CONTRIBUTING.md) · [Windows source](https://github.com/Gerahamu/G-paster/tree/v1.1.0-windows) · [MIT](LICENSE)

剪贴板、常用语和截图，收进一个轻巧的本地工作面板。<br />
复制过的内容，随时可以再找到。

![macOS](https://img.shields.io/badge/macOS-Apple%20Silicon-262626?style=flat-square)
![本地处理](https://img.shields.io/badge/处理-本地完成-707786?style=flat-square)

**[下载 macOS v1.10](https://github.com/Gerahamu/G-paster/releases/download/v1.10/G-paster-v1.10-macos-arm64.zip)**　·　**[Windows v1.1.0](https://github.com/Gerahamu/G-paster/releases/tag/v1.1.0-windows)**

[操作演示](#操作演示)　·　[快速开始](#快速开始)　·　[功能介绍](#功能)　·　[开发构建](#开发构建)

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/app-dark.png" />
  <img src="docs/readme/app-light.png" width="400" alt="G-paster v1.10 剪贴板面板，展示文字和链接记录" />
</picture>

<br />
<sub>G-paster v1.10 · 实际界面 · 示例内容</sub>

</div>

<br />

## 功能

### 剪贴板

文字、链接、图片和文件引用集中在一处。搜索后点击条目即可复制，图片和文件也支持拖出使用。文件默认只记录引用，可在设置中选择是否保存副本。

### 常用语

将经常使用的文字或图片存起来，按分类整理，随时搜索和复制。图片常用语也支持文字识别搜索。

### 截图与文字识别

在 macOS 上按 **Control + V** 打开区域截图，悬停预选窗口，或拖动框选屏幕。调整选区后，可以保存截图或识别文字并复制。快捷键可在设置中更改。

图片会在后台进行本地文字识别，可在剪贴板、常用语和截图中搜索图片里的关键词。索引随对应记录清理。

### 本地与个性化

剪贴板内容、图片和文字识别索引保存在本机。支持浅色、深色和跟随系统外观，也可调整保留数量、开机启动和窗口行为。

## 操作演示

搜索 `feedback`，点击匹配记录右侧的书签，输入分类 `Replies` 并保存。切到「常用语」即可再次找到这条回复。

<p align="center">
  <img src="docs/readme/search-and-save.gif" width="400" alt="在剪贴板搜索 feedback，将回复保存到 Replies 分类，再打开常用语查看" /><br />
  <sub>macOS 英文界面实录 · 使用模拟剪贴板和示例内容</sub>
</p>

## 快速开始

### macOS · Apple Silicon

1. 从 [macOS v1.10 Release](https://github.com/Gerahamu/G-paster/releases/tag/v1.10) 下载 Apple Silicon 安装包，解压后将 G-paster 拖入「应用程序」。
2. 打开 G-paster，默认按 **Control + C** 显示或收起面板。快捷键可在设置中更改。
3. 使用区域截图时，在系统设置的「隐私与安全性 → 屏幕与系统音频录制」中允许 G-paster，并按系统提示重新打开应用。

macOS v1.10 为 ad-hoc 临时签名构建，未经 Apple 公证，Gatekeeper 可能限制首次打开。更换临时签名构建后，系统可能要求重新授权录屏。Intel Mac 构建尚未验证。

### macOS 升级与录屏权限

升级前从菜单栏退出 G-paster，将新版放在「应用程序」里原来的位置，再从那里启动。不要删除应用支持目录。若需要备份，请在退出后将下方数据目录复制到受保护的位置。当前下载仍为 v1.10。

- **开关已打开却无法截图**　临时签名可能随构建变化。先完全退出并重新打开。若仍失败，在「系统设置 → 隐私与安全性 → 屏幕与系统音频录制」中仅移除 G-paster，点「+」重新添加正在使用的应用，允许后按提示重启应用。不要重置其他应用的授权。
- **v1.10.1 开发版**　右击菜单栏图标，选择「检查录屏权限…」。对话框显示当前版本、应用位置及可读取的签名信息，可点「在访达中显示」确认副本。检查本身不会截图。若权限受系统策略限制，请联系管理员。
- **权限正常但截图失败**　先检查显示器连接和快捷键冲突。用菜单栏的「区域截图」区分按键冲突与抓取失败。

### Windows · x64

从 [Windows v1.1.0 Release](https://github.com/Gerahamu/G-paster/releases/tag/v1.1.0-windows) 下载安装版或便携版。按 **Ctrl + Shift + F9** 打开区域截图，识别语言取决于系统安装的 Windows OCR 语言包。两个版本均未做 Authenticode 签名，可使用同页的 `SHA256SUMS-Windows-1.1.0.txt` 核对文件。

### 核对下载文件

从同一 macOS Release 下载 ZIP 和 `SHA256SUMS.txt`，放在同一目录后运行 `shasum -a 256 -c SHA256SUMS.txt`。确认对应 ZIP 显示 `OK`。校验和用于检查文件是否一致，不能代替 Apple 公证。

## 数据位置

macOS 应用数据位于 `~/Library/Application Support/G-paster/`。清空历史会移除应用管理的对应记录和图片，文件引用指向的原文件不会因此删除。

## 开发构建

本分支以 [macOS v1.10](https://github.com/Gerahamu/G-paster/tree/v1.10) 为基础，包含未发布改动。复现 Windows 版请使用 [v1.1.0-windows 源码](https://github.com/Gerahamu/G-paster/tree/v1.1.0-windows)，两端功能和打包脚本有差异。

建议使用 Node.js 24 和 Xcode 命令行工具。开发时也需要编译 Swift 辅助程序才能使用本地 OCR 和窗口预选。

```bash
npm ci
npm run typecheck
npm test
npm run build
mkdir -p work
swiftc -O native/ocr.swift -o work/gpaster-ocr
profile="$(mktemp -d)" && GPASTER_DEV_USER_DATA="$profile" npm run desktop
```

临时目录仅隔离应用数据，仍会读取系统剪贴板。请先退出日常使用的 G-paster，并使用模拟内容测试。

在 Apple Silicon Mac 上构建本地测试包：

```bash
npm run package:mac:adhoc
```

该命令生成临时签名的测试包。正式分发签名、公证及构建要求请参阅项目打包脚本。查看 [更新记录](CHANGELOG.md) 和 [Releases](https://github.com/Gerahamu/G-paster/releases) 了解已发布版本。

## 反馈与许可

欢迎提交 [Issue](https://github.com/Gerahamu/G-paster/issues/new) 或阅读[贡献指南](CONTRIBUTING.md)。请用虚构内容复现，不要上传真实剪贴板历史、截图或识别索引。

本分支源码采用 [MIT 许可证](LICENSE)。

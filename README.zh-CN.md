
<p align="center">
  <a href="README.md">한국어</a> · <a href="README.en.md">English (US)</a> · <a href="README.en-GB.md">English (UK)</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a> · <a href="README.fr.md">Français</a>
</p>

<p align="center">
  <img src="docs/assets/icon.png" width="128" alt="SoundCompas">
</p>

<h1 align="center">SoundCompas</h1>

<p align="center">
  以 Roland Sound Canvas SC-8850 为原型的 64 分部 GS/GM2 音源模块 · VST3 / AU / Standalone<br>
  <a href="https://github.com/jayusop/SoundCompas/releases/latest"><b>⬇ 下载最新版本</b></a> ·
  <a href="https://jayusop.github.io/SoundCompas/">介绍页面</a>
</p>

<p align="center">
  <img alt="macOS 12+" src="https://img.shields.io/badge/macOS-12%2B-ffb340">
  <img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-a8691a">
  <img alt="VST3 / AU / Standalone" src="https://img.shields.io/badge/VST3%20%2F%20AU%20%2F%20Standalone-supported-2e2e34">
  <img alt="许可证 AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3fb950">
  <img alt="Release" src="https://img.shields.io/github/v/release/jayusop/SoundCompas?color=ffd48a">
</p>

<p align="center">
  <img src="docs/assets/screenshot.png" width="860" alt="SoundCompas">
</p>

---

**SoundCompas** 是一款以 **Roland Sound Canvas SC-8850** 为原型制作的免费虚拟音源模块。它沿用 SC-8850 的 MIDI 实现——64 分部、4 个端口、GS / GM / GM2、GS SysEx 与 NRPN——并把带有琥珀色 LCD 和飞梭旋钮的半机架前面板搬进了 DAW。声音由 **SoundFont 2** 音色库发出，并默认附带以真实乐器录音制作的 GS 兼容音色库 **GeneralUser GS 2.0.3**，打开即可直接演奏。为 SC-8850 制作的 64 分部 MIDI 文件也能按原样播放。

> 系统要求：macOS 12 或更高版本（Apple Silicon / Intel），或 Windows 10 / 11（x64 / ARM64）· 支持 VST3 或 AU 的 DAW，或独立运行程序

## 安装

### macOS

1. 从 [Releases](https://github.com/jayusop/SoundCompas/releases/latest) 下载 `SoundCompas-macOS-Universal.zip`（或 `AppleSilicon` / `Intel`）并解压。
2. 按所用 DAW 复制相应文件（在访达中按 <kbd>⌘⇧G</kbd> 打开路径）。

   | 文件 | 复制到 |
   |---|---|
   | `SoundCompas.vst3` | `~/Library/Audio/Plug-Ins/VST3` |
   | `SoundCompas.component` | `~/Library/Audio/Plug-Ins/Components`（Logic、GarageBand） |
   | `SoundCompas.app` | `/Applications`（无需 DAW 独立运行） |

3. 这是未经 Apple 公证的个人发布版本，macOS 可能提示"已损坏"或"无法验证开发者"。请在终端中解除：
   ```bash
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/SoundCompas.vst3
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/Components/SoundCompas.component
   xattr -dr com.apple.quarantine /Applications/SoundCompas.app
   ```

4. 重启 DAW 或重新扫描插件，然后在乐器轨道上加载 **SoundCompas**。

### Windows

> 当前版本（0.1.0）仅提供 macOS 版本。在 Windows 上请按下方[源代码与构建](#源代码与构建)自行构建，或等待之后的版本提供安装程序。

1. 从 [Releases](https://github.com/jayusop/SoundCompas/releases/latest) 下载适合你电脑的安装程序（x64 或 ARM64）并运行。
2. VST3 会安装到 `C:\Program Files\Common Files\VST3\`。请在 DAW 中重新扫描插件。

## 功能

| 类别 | 功能 |
|---|---|
| 结构 | 64 分部（A01–D16）· 4 端口（A–D），每个分部可单独设定接收通道，支持 SMF FF 21 端口指定 |
| MIDI | GS SysEx（校验和验证）、GS NRPN、GM2 音色控制器与 RPN、通用 SysEx、SC 显示 SysEx（文字与 16×16 点阵） |
| 声音 | SoundFont 2（SF2 2.04 调制器、24 位 sm24）、默认附带 GeneralUser GS 2.0.3、叠加音色库（如专用钢琴）、GS 基本音色替代 |
| 真实感 | REALISM（OFF / LIGHT / NORMAL / RICH）——人性化、音准漂移、力度音色、钢琴制音器共鸣（88 弦） |
| 引擎 | 24 抽头 windowed-sinc 插值、逐采样增益斜坡、ZDF 滤波器、256 复音 + 64 淡出复音、前瞻限幅器 |
| 效果 | 8 种混响、8 种合唱、10 种延迟、2 段 EQ、48 种插入效果 |
| 面板 | 琥珀色 LCD（4 种背光）、分部电平表、VALUE 旋钮、内置 SMF 播放器、`.sf2` / `.mid` 拖放 |

## 音色库

插件包内默认附带 **GeneralUser GS 2.0.3**（S. Christian Collins），这是以真实乐器采样制作的 GS/SC-88 兼容音色库，允许再发布。启动时按以下顺序查找，加载第一个含有 `.sf2` 的文件夹中的音色库；同一文件夹内 GS 音色库优先。可随时用面板上的 **SF2** 按钮或拖放更换，路径会保存在 DAW 工程中。

1. `~/Library/Application Support/SoundCompas/SoundFonts/`（Windows：`%APPDATA%\SoundCompas\SoundFonts\`）
2. 插件/应用包内的 `Resources/SoundFonts/`（Windows 为 `.exe` 旁的 `SoundFonts\`）——GeneralUser GS
3. `~/Library/Application Support/Tablarion/SoundFonts/`（Tablarion / RSE-VST 的 GM 音色库）
4. 内置 GM 音色库（合成波形）

**叠加音色库**：`SoundFonts/Overlays/` 文件夹中的 `.sf2` 会叠加在主音色库之上，只替换编号相同的音色。例如放入 [FreePats](https://freepats.zenvoid.org/) 的 **Salamander Grand Piano**（Alexander Holm，CC-BY 3.0，约 1.27 GB，未随附），就只会替换钢琴。音量与力度会自动匹配，可在 SYSTEM ▸ OVERLAY 中开关。

## 源代码与构建

完整源代码公开在 [SoundCompas-Dev](https://github.com/jayusop/SoundCompas-Dev) 仓库中。需要 CMake 3.22 或更高版本，JUCE 8.0.9 由 `setup.sh` 自动下载。

```bash
# macOS
brew install cmake
git clone https://github.com/jayusop/SoundCompas-Dev.git
cd SoundCompas-Dev
./setup.sh                 # 生成 build/SoundCompas.xcodeproj
./build.sh universal       # applesilicon | intel | all | dist
```

```bat
:: Windows（Visual Studio 2022、CMake、Git）
build-windows.bat          :: x64
build-windows.bat arm64    :: ARM64
```

## 许可证

**免费**，以 **GNU AGPL v3 或更高版本**发布。

- 个人和商业用途均可自由使用，用本插件制作的音乐与音频归创作者所有。默认音色库 GeneralUser GS 也可不受限制地用于商业音乐制作。（自行加载的 SoundFont 遵循各自的许可证。）
- 修改或再发布插件本身时，必须一并公开完整源代码并保持 AGPLv3。
- 以开源许可证使用 JUCE 8.0.9（AGPLv3）和 Steinberg VST3 SDK 3.7.12（GPLv3）。随附的 GeneralUser GS 2.0.3 遵循 GeneralUser GS License v2.0（允许自由使用、修改和再发布）。

全文：[LICENSE](LICENSE)（英文原文）· [LICENSE.ko.md](LICENSE.ko.md)（韩文说明）· [第三方许可证](docs/THIRD_PARTY_NOTICES.txt)

SoundCompas 是与 Roland Corporation 无关的独立项目，不包含 Roland 的固件、ROM 或采样数据。Roland、Sound Canvas、SC-8850、GS 是 Roland Corporation 的商标，此处仅用于说明原型与兼容性。VST 是 Steinberg Media Technologies GmbH 的注册商标，Audio Units 和 macOS 是 Apple Inc. 的商标，SoundFont 是 Creative Technology Ltd. 的注册商标。

## 联系方式

- 问题反馈：[Issues](https://github.com/jayusop/SoundCompas/issues) · 邮箱 jayusop@gmail.com

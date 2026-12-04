
<p align="center">
  <a href="README.md">한국어</a> · <b>English (US)</b> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.fr.md">Français</a>
</p>

<p align="center">
  <img src="docs/assets/icon.png" width="128" alt="SoundCompas">
</p>

<h1 align="center">SoundCompas</h1>

<p align="center">
  A 64-part GS/GM2 sound module inspired by the Roland Sound Canvas SC-8850 · VST3 / AU / Standalone<br>
  <a href="https://github.com/jayusop/SoundCompas/releases/latest"><b>⬇ Download the latest version</b></a> ·
  <a href="https://jayusop.github.io/SoundCompas/">Website</a>
</p>

<p align="center">
  <img alt="macOS 12+" src="https://img.shields.io/badge/macOS-12%2B-ffb340">
  <img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-a8691a">
  <img alt="VST3 / AU / Standalone" src="https://img.shields.io/badge/VST3%20%2F%20AU%20%2F%20Standalone-supported-2e2e34">
  <img alt="License AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3fb950">
  <img alt="Release" src="https://img.shields.io/github/v/release/jayusop/SoundCompas?color=ffd48a">
</p>

<p align="center">
  <img src="docs/assets/screenshot.png" width="860" alt="SoundCompas">
</p>

---

**SoundCompas** is a free virtual sound module inspired by the **Roland Sound Canvas SC-8850**. It follows the SC-8850's MIDI implementation — 64 parts, 4 ports, GS / GM / GM2, GS SysEx and NRPN — and brings its half-rack front panel, amber LCD and jog dial into your DAW. Sounds come from **SoundFont 2** banks, and **GeneralUser GS 2.0.3** — a GS-compatible bank built from recorded instruments — is included, so it plays the moment you open it. 64-part MIDI files written for the SC-8850 play as intended.

> Requirements: macOS 12 or later (Apple Silicon / Intel) or Windows 10 / 11 (x64 / ARM64) · a DAW that hosts VST3 or AU, or the standalone app

## Installation

### macOS

1. Download `SoundCompas-macOS-Universal.zip` (or `AppleSilicon` / `Intel`) from [Releases](https://github.com/jayusop/SoundCompas/releases/latest) and unzip it.
2. Copy the files your DAW uses (in Finder, press <kbd>⌘⇧G</kbd> to open a path).

   | File | Copy to |
   |---|---|
   | `SoundCompas.vst3` | `~/Library/Audio/Plug-Ins/VST3` |
   | `SoundCompas.component` | `~/Library/Audio/Plug-Ins/Components` (Logic, GarageBand) |
   | `SoundCompas.app` | `/Applications` (runs without a DAW) |

3. This is an un-notarized personal release, so macOS may say it is damaged or from an unidentified developer. Clear the flag in Terminal:
   ```bash
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/SoundCompas.vst3
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/Components/SoundCompas.component
   xattr -dr com.apple.quarantine /Applications/SoundCompas.app
   ```

4. Restart your DAW or rescan plug-ins, then insert **SoundCompas** on an instrument track.

### Windows

> The current release (0.1.0) has macOS builds only. On Windows, follow [Source code and building](#source-code-and-building) below, or use the installer once a later release includes it.

1. Download and run the installer for your PC (x64 or ARM64) from [Releases](https://github.com/jayusop/SoundCompas/releases/latest).
2. The VST3 is installed to `C:\Program Files\Common Files\VST3\`. Rescan plug-ins in your DAW.

## Features

| Area | Features |
|---|---|
| Structure | 64 parts (A01–D16) on 4 ports (A–D), per-part receive channel, SMF FF 21 port assignment |
| MIDI | GS SysEx (checksum verified), GS NRPN, GM2 sound controllers and RPN, universal SysEx, SC display SysEx (text and 16×16 dots) |
| Sound | SoundFont 2 (SF2 2.04 modulators, 24-bit sm24), GeneralUser GS 2.0.3 default bank included, overlay banks (e.g. a dedicated piano), GS capital-tone fallback |
| Realism | REALISM (OFF / LIGHT / NORMAL / RICH) — humanize, intonation drift, velocity-dependent tone, piano damper resonance (88 strings) |
| Engine | 24-tap windowed-sinc interpolation, per-sample gain ramps, ZDF filter, 256 voices + 64 fade-out voices, look-ahead limiter |
| Effects | 8 reverbs, 8 choruses, 10 delays, 2-band EQ, 48 insertion effects |
| Panel | Amber LCD (4 backlight colors), part level meter, VALUE dial, built-in SMF player, `.sf2` / `.mid` drag and drop |

## Sound banks

**GeneralUser GS 2.0.3** by S. Christian Collins ships inside the plug-in bundle as the default bank — a GS / SC-88-compatible bank made from recorded instruments, free to redistribute. At start-up SoundCompas loads the `.sf2` from the first folder below that has one; within a folder, GS banks come first. Switch banks any time with the **SF2** button or drag and drop; the path is saved in your DAW project.

1. `~/Library/Application Support/SoundCompas/SoundFonts/` (Windows: `%APPDATA%\SoundCompas\SoundFonts\`)
2. `Resources/SoundFonts/` inside the plug-in / app bundle (on Windows, `SoundFonts\` next to the `.exe`) — GeneralUser GS
3. `~/Library/Application Support/Tablarion/SoundFonts/` (the Tablarion / RSE-VST GM bank)
4. The built-in GM bank (synthesised waveforms)

**Overlay banks**: any `.sf2` in `SoundFonts/Overlays/` is layered over the main bank and replaces only the tones with matching numbers. Add **Salamander Grand Piano** from [FreePats](https://freepats.zenvoid.org/) (Alexander Holm, CC-BY 3.0, about 1.27 GB, not bundled), for example, and only the piano changes. Level and dynamics are matched automatically; toggle it with SYSTEM ▸ OVERLAY.

## Source code and building

The complete source code is public in the [SoundCompas-Dev](https://github.com/jayusop/SoundCompas-Dev) repository. You need CMake 3.22+; `setup.sh` fetches JUCE 8.0.9.

```bash
# macOS
brew install cmake
git clone https://github.com/jayusop/SoundCompas-Dev.git
cd SoundCompas-Dev
./setup.sh                 # generates build/SoundCompas.xcodeproj
./build.sh universal       # applesilicon | intel | all | dist
```

```bat
:: Windows (Visual Studio 2022, CMake, Git)
build-windows.bat          :: x64
build-windows.bat arm64    :: ARM64
```

## License

**Free**, distributed under the **GNU AGPL v3 or later**.

- Use it freely for personal and commercial work; music and audio you make with it are yours. The default GeneralUser GS bank is also free for commercial music. (SoundFonts you add yourself are covered by their own licenses.)
- If you modify or redistribute the plug-in itself, you must publish the complete source and keep the AGPLv3.
- Uses JUCE 8.0.9 (AGPLv3) and the Steinberg VST3 SDK 3.7.12 (GPLv3) under their open-source licenses. The bundled GeneralUser GS 2.0.3 is under the GeneralUser GS License v2.0 (free use, modification and redistribution).

Full text: [LICENSE](LICENSE) · [Korean summary](LICENSE.ko.md) · [Third-party licenses](docs/THIRD_PARTY_NOTICES.txt)

SoundCompas is an independent project, not affiliated with Roland Corporation, and contains no Roland firmware, ROM or sample data. Roland, Sound Canvas, SC-8850 and GS are trademarks of Roland Corporation and are used only to describe the motif and compatibility. VST is a registered trademark of Steinberg Media Technologies GmbH; Audio Units and macOS are trademarks of Apple Inc.; SoundFont is a registered trademark of Creative Technology Ltd.

## Contact

- Bug reports: [Issues](https://github.com/jayusop/SoundCompas/issues) · email jayusop@gmail.com

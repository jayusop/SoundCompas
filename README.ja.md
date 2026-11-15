
<p align="center">
  <a href="README.md">한국어</a> · <a href="README.en.md">English (US)</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b> · <a href="README.fr.md">Français</a>
</p>

<p align="center">
  <img src="docs/assets/icon.png" width="128" alt="SoundCompas">
</p>

<h1 align="center">SoundCompas</h1>

<p align="center">
  Roland Sound Canvas SC-8850 をモチーフにした 64 パート GS/GM2 音源モジュール · VST3 / AU / Standalone<br>
  <a href="https://github.com/jayusop/SoundCompas/releases/latest"><b>⬇ 最新版をダウンロード</b></a> ·
  <a href="https://jayusop.github.io/SoundCompas/">紹介ページ</a>
</p>

<p align="center">
  <img alt="macOS 12+" src="https://img.shields.io/badge/macOS-12%2B-ffb340">
  <img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-a8691a">
  <img alt="VST3 / AU / Standalone" src="https://img.shields.io/badge/VST3%20%2F%20AU%20%2F%20Standalone-supported-2e2e34">
  <img alt="ライセンス AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3fb950">
  <img alt="Release" src="https://img.shields.io/github/v/release/jayusop/SoundCompas?color=ffd48a">
</p>

<p align="center">
  <img src="docs/assets/screenshot.png" width="860" alt="SoundCompas">
</p>

---

**SoundCompas** は **Roland Sound Canvas SC-8850** をモチーフにした無料の仮想音源モジュールです。64 パート・4 ポート・GS / GM / GM2・GS SysEx・NRPN まで SC-8850 の MIDI インプリメンテーションに沿って動作し、アンバー LCD とジョグダイヤルを備えたハーフラックのフロントパネルを DAW の中に再現しました。音は **SoundFont 2** バンクで鳴らし、初回起動時は内蔵 GM バンクですぐに演奏できます。SC-8850 向けに作られた 64 パートの MIDI ファイルもそのまま再生できます。

> 動作環境：macOS 12 以降（Apple Silicon / Intel）または Windows 10 / 11（x64 / ARM64）· VST3 または AU に対応した DAW、またはスタンドアロンアプリ

## インストール

### macOS

1. [Releases](https://github.com/jayusop/SoundCompas/releases/latest) から `SoundCompas-macOS-Universal.zip`（または `AppleSilicon` / `Intel`）をダウンロードして展開します。
2. 使用する DAW に合わせてファイルをコピーします（Finder で <kbd>⌘⇧G</kbd> を押すとパスを開けます）。

   | ファイル | コピー先 |
   |---|---|
   | `SoundCompas.vst3` | `~/Library/Audio/Plug-Ins/VST3` |
   | `SoundCompas.component` | `~/Library/Audio/Plug-Ins/Components`（Logic、GarageBand） |
   | `SoundCompas.app` | `/Applications`（DAW なしで単体起動） |

3. Apple の公証を受けていない個人配布版のため、macOS が「壊れている」「開発元を確認できない」と警告することがあります。ターミナルで解除してください。
   ```bash
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/SoundCompas.vst3
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/Components/SoundCompas.component
   xattr -dr com.apple.quarantine /Applications/SoundCompas.app
   ```

4. DAW を再起動するかプラグインを再スキャンし、インストゥルメントトラックに **SoundCompas** を読み込みます。

### Windows

1. [Releases](https://github.com/jayusop/SoundCompas/releases/latest) から PC に合ったインストーラー（x64 または ARM64）をダウンロードして実行します。
2. VST3 は `C:\Program Files\Common Files\VST3\` にインストールされます。DAW でプラグインを再スキャンしてください。

## 機能

| 分類 | 内容 |
|---|---|
| 構成 | 64 パート（A01–D16）· 4 ポート（A–D）、パートごとの受信チャンネル、SMF FF 21 によるポート指定に対応 |
| MIDI | GS SysEx（チェックサム検証）、GS NRPN、GM2 サウンドコントローラー・RPN、ユニバーサル SysEx、SC ディスプレイ SysEx（テキスト・16×16 ドット） |
| サウンド | SoundFont 2（SF2 2.04 モジュレーター、24 ビット sm24）、内蔵 GM バンク、GS キャピタルトーンへの置き換え |
| エンジン | 24 タップ windowed-sinc 補間、サンプル単位のゲインランプ、ZDF フィルター、256 ボイス＋フェードアウト用 64 ボイス、ルックアヘッドリミッター |
| エフェクト | リバーブ 8 種、コーラス 8 種、ディレイ 10 種、2 バンド EQ、インサーション EFX 48 種 |
| パネル | アンバー LCD（バックライト 4 色）、パートレベルメーター、VALUE ダイヤル、内蔵 SMF プレーヤー、`.sf2` / `.mid` のドラッグ＆ドロップ |

## サウンドバンク

起動時に次の順で探し、最初に見つかった `.sf2` を読み込みます。パネルの **SF2** ボタンやドラッグ＆ドロップでいつでも切り替えられ、パスは DAW プロジェクトに保存されます。

1. `~/Library/Application Support/SoundCompas/SoundFonts/`（Windows：`%APPDATA%\SoundCompas\SoundFonts\`）
2. `~/Library/Application Support/Tablarion/SoundFonts/`（Tablarion / RSE-VST の GM バンク）
3. 内蔵 GM バンク

## ソースコードとビルド

ソースコードはすべて [SoundCompas-Dev](https://github.com/jayusop/SoundCompas-Dev) リポジトリで公開しています。CMake 3.22 以降が必要で、JUCE 8.0.9 は `setup.sh` が取得します。

```bash
# macOS
brew install cmake
git clone https://github.com/jayusop/SoundCompas-Dev.git
cd SoundCompas-Dev
./setup.sh                 # build/SoundCompas.xcodeproj を生成
./build.sh universal       # applesilicon | intel | all | dist
```

```bat
:: Windows（Visual Studio 2022、CMake、Git）
build-windows.bat          :: x64
build-windows.bat arm64    :: ARM64
```

## ライセンス

**無料**で、**GNU AGPL v3 以降**のもとで配布しています。

- 個人・商用を問わず自由に使えます。このプラグインで作った音楽やオーディオは作った人のものです。（読み込んだ SoundFont はそれぞれのライセンスに従います。）
- プラグイン自体を改変・再配布する場合は、ソースコード全体を公開し、AGPLv3 を維持する必要があります。
- JUCE 8.0.9（AGPLv3）と Steinberg VST3 SDK 3.7.12（GPLv3）をオープンソースライセンスで使用しています。

全文：[LICENSE](LICENSE)（英語原文）· [LICENSE.ko.md](LICENSE.ko.md)（韓国語の案内）· [サードパーティーライセンス](docs/THIRD_PARTY_NOTICES.txt)

SoundCompas は Roland Corporation とは関係のない独立したプロジェクトで、Roland のファームウェア・ROM・サンプルデータは含まれていません。Roland、Sound Canvas、SC-8850、GS は Roland Corporation の商標で、モチーフと互換性の説明にのみ使用しています。VST は Steinberg Media Technologies GmbH の登録商標、Audio Units と macOS は Apple Inc. の商標、SoundFont は Creative Technology Ltd. の登録商標です。

## お問い合わせ

- 不具合の報告：[Issues](https://github.com/jayusop/SoundCompas/issues) · メール jayusop@gmail.com

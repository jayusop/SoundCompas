
<p align="center">
  <b>한국어</b> · <a href="README.en.md">English (US)</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.fr.md">Français</a>
</p>

<p align="center">
  <img src="docs/assets/icon.png" width="128" alt="SoundCompas">
</p>

<h1 align="center">SoundCompas</h1>

<p align="center">
  Roland Sound Canvas SC-8850을 모티프로 만든 64파트 GS/GM2 사운드 모듈 · VST3 / AU / Standalone<br>
  <a href="https://github.com/jayusop/SoundCompas/releases/latest"><b>⬇ 최신 버전 다운로드</b></a> ·
  <a href="https://jayusop.github.io/SoundCompas/">소개 페이지</a>
</p>

<p align="center">
  <img alt="macOS 12+" src="https://img.shields.io/badge/macOS-12%2B-ffb340">
  <img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-a8691a">
  <img alt="VST3 / AU / Standalone" src="https://img.shields.io/badge/VST3%20%2F%20AU%20%2F%20Standalone-supported-2e2e34">
  <img alt="라이선스 AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3fb950">
  <img alt="Release" src="https://img.shields.io/github/v/release/jayusop/SoundCompas?color=ffd48a">
</p>

<p align="center">
  <img src="docs/assets/screenshot.png" width="860" alt="SoundCompas">
</p>

---

**SoundCompas**는 **Roland Sound Canvas SC-8850**을 모티프로 만든 무료 가상 음원 모듈입니다. 64파트 · 4포트 · GS/GM/GM2 · GS SysEx · NRPN까지 SC-8850의 MIDI 구현을 그대로 따르고, 앰버 LCD와 조그 다이얼이 달린 하프랙 프런트 패널을 DAW 안으로 옮겨 왔습니다. 소리는 **SoundFont 2** 뱅크로 내며, 실제 악기를 녹음해 만든 GS 호환 뱅크 **GeneralUser GS 2.0.3**이 기본으로 들어 있어 열자마자 바로 연주할 수 있습니다. SC-8850용으로 만든 64파트 MIDI 파일도 그대로 재생합니다.

> 요구 사항: macOS 12 이상 (Apple Silicon / Intel) 또는 Windows 10 / 11 (x64 / ARM64) · VST3 또는 AU를 지원하는 DAW, 또는 단독 실행 앱

## 설치

### macOS

1. [Releases](https://github.com/jayusop/SoundCompas/releases/latest)에서 `SoundCompas-macOS-Universal.zip`(또는 `AppleSilicon` / `Intel`)을 내려받아 압축을 풉니다.
2. 쓰는 DAW에 맞는 파일을 복사합니다 (Finder에서 <kbd>⌘⇧G</kbd>로 경로 열기).

   | 파일 | 복사할 위치 |
   |---|---|
   | `SoundCompas.vst3` | `~/Library/Audio/Plug-Ins/VST3` |
   | `SoundCompas.component` | `~/Library/Audio/Plug-Ins/Components` (Logic, GarageBand) |
   | `SoundCompas.app` | `/Applications` (DAW 없이 단독 실행) |

3. Apple 공증을 받지 않은 개인 배포판이라 macOS가 "손상되었거나 확인할 수 없는 개발자" 경고를 띄울 수 있습니다. 터미널에서 해제하세요.
   ```bash
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/SoundCompas.vst3
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/Components/SoundCompas.component
   xattr -dr com.apple.quarantine /Applications/SoundCompas.app
   ```

4. DAW를 다시 시작하거나 플러그인을 다시 스캔한 뒤 악기 트랙에 **SoundCompas**를 올립니다.

### Windows

> 현재 릴리스(0.1.0)에는 macOS 빌드만 있습니다. Windows에서는 아래 [소스 코드와 빌드](#소스-코드와-빌드)를 따르거나, 이후 릴리스에 올라오는 설치 프로그램을 쓰세요.

1. [Releases](https://github.com/jayusop/SoundCompas/releases/latest)에서 PC에 맞는 설치 프로그램(x64 또는 ARM64)을 받아 실행합니다.
2. VST3는 `C:\Program Files\Common Files\VST3\`에 설치됩니다. DAW에서 플러그인을 다시 스캔하세요.

## 기능

| 영역 | 기능 |
|---|---|
| 구조 | 64파트(A01–D16) · 4포트(A–D), 파트별 수신 채널, SMF FF 21 포트 지정 지원 |
| MIDI | GS SysEx(체크섬 검증), GS NRPN, GM2 사운드 컨트롤러·RPN, 유니버설 SysEx, SC 디스플레이 SysEx(텍스트·16×16 도트) |
| 사운드 | SoundFont 2(SF2 2.04 모듈레이터, 24비트 sm24), 기본 뱅크 GeneralUser GS 2.0.3 동봉, 오버레이 뱅크(전용 피아노 등), GS 캐피털 톤 대체 |
| 사실감 | REALISM(OFF/LIGHT/NORMAL/RICH) — 휴머나이즈, 인토네이션 드리프트, 벨로시티 음색, 피아노 댐퍼 공명(88현) |
| 엔진 | 24탭 windowed-sinc 보간, 샘플 단위 게인 램프, ZDF 필터, 256보이스 + 페이드아웃 64보이스, 룩어헤드 리미터 |
| 이펙트 | 리버브 8종, 코러스 8종, 딜레이 10종, 2밴드 EQ, 인서션 EFX 48종 |
| 패널 | 앰버 LCD(백라이트 4색), 파트 레벨 미터, VALUE 다이얼, 내장 SMF 플레이어, `.sf2` / `.mid` 드래그 앤 드롭 |

## 사운드 뱅크

기본 뱅크로 **GeneralUser GS 2.0.3**(S. Christian Collins)이 플러그인 번들에 들어 있습니다. 실제 악기 샘플로 만든 GS/SC-88 호환 뱅크이며 재배포가 허용됩니다. 시작할 때 아래 순서로 찾아 첫 번째 폴더의 `.sf2`를 로드하고, 한 폴더 안에서는 GS용 뱅크가 먼저입니다. 패널의 **SF2** 버튼이나 드래그 앤 드롭으로 언제든 바꿀 수 있고, 경로는 DAW 프로젝트에 저장됩니다.

1. `~/Library/Application Support/SoundCompas/SoundFonts/` (Windows: `%APPDATA%\SoundCompas\SoundFonts\`)
2. 플러그인/앱 번들 안의 `Resources/SoundFonts/` (Windows는 `.exe` 옆의 `SoundFonts\`) — GeneralUser GS
3. `~/Library/Application Support/Tablarion/SoundFonts/` (Tablarion / RSE-VST의 GM 뱅크)
4. 내장 GM 뱅크(합성 파형)

**오버레이 뱅크**: `SoundFonts/Overlays/` 폴더의 `.sf2`는 메인 뱅크 위에 겹쳐 같은 번호의 음색만 바꿉니다. 예를 들어 [FreePats](https://freepats.zenvoid.org/)의 **Salamander Grand Piano**(Alexander Holm, CC-BY 3.0, 약 1.27 GB, 번들 미포함)를 넣으면 피아노만 바뀝니다. 레벨과 다이내믹은 자동으로 맞춰지며, SYSTEM ▸ OVERLAY로 켜고 끌 수 있습니다.

## 소스 코드와 빌드

전체 소스 코드는 [SoundCompas-Dev](https://github.com/jayusop/SoundCompas-Dev) 저장소에 공개되어 있습니다. CMake 3.22 이상이 필요하며, JUCE 8.0.9는 `setup.sh`가 내려받습니다.

```bash
# macOS
brew install cmake
git clone https://github.com/jayusop/SoundCompas-Dev.git
cd SoundCompas-Dev
./setup.sh                 # Xcode 프로젝트 생성 → build/SoundCompas.xcodeproj
./build.sh universal       # applesilicon | intel | all | dist
```

```bat
:: Windows (Visual Studio 2022, CMake, Git)
build-windows.bat          :: x64
build-windows.bat arm64    :: ARM64
```

## 라이선스

**무료**이며 **GNU AGPL v3 이상**으로 배포됩니다.

- 개인·상업 작업 모두 자유롭게 쓸 수 있고, 이 플러그인으로 만든 음악과 오디오는 만든 사람의 것입니다. 기본 뱅크 GeneralUser GS도 상업 음악 제작에 제한이 없습니다. (직접 불러온 SoundFont는 각 뱅크의 라이선스를 따릅니다.)
- 플러그인 자체를 수정하거나 재배포할 때는 전체 소스를 함께 공개하고 AGPLv3를 유지해야 합니다.
- JUCE 8.0.9(AGPLv3)와 Steinberg VST3 SDK 3.7.12(GPLv3)를 오픈소스 라이선스로 사용합니다. 동봉한 GeneralUser GS 2.0.3은 GeneralUser GS License v2.0(자유로운 사용·수정·재배포 허용)을 따릅니다.

전문: [LICENSE](LICENSE) (영어 원문) · [LICENSE.ko.md](LICENSE.ko.md) (한국어 안내) · [제3자 라이선스](docs/THIRD_PARTY_NOTICES.txt)

SoundCompas는 Roland Corporation과 관계가 없는 독립 프로젝트이며, Roland의 펌웨어·ROM·샘플 데이터를 포함하지 않습니다. Roland, Sound Canvas, SC-8850, GS는 Roland Corporation의 상표이며 모티프와 호환성 설명에만 쓰입니다. VST는 Steinberg Media Technologies GmbH의 등록 상표, Audio Units와 macOS는 Apple Inc.의 상표, SoundFont는 Creative Technology Ltd.의 등록 상표입니다.

## 문의

- 버그 신고: [Issues](https://github.com/jayusop/SoundCompas/issues) · 메일 jayusop@gmail.com

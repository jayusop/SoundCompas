
<p align="center">
  <a href="README.md">한국어</a> · <a href="README.en.md">English (US)</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <b>Français</b>
</p>

<p align="center">
  <img src="docs/assets/icon.png" width="128" alt="SoundCompas">
</p>

<h1 align="center">SoundCompas</h1>

<p align="center">
  Module sonore GS/GM2 à 64 parties inspiré du Roland Sound Canvas SC-8850 · VST3 / AU / Standalone<br>
  <a href="https://github.com/jayusop/SoundCompas/releases/latest"><b>⬇ Télécharger la dernière version</b></a> ·
  <a href="https://jayusop.github.io/SoundCompas/">Site de présentation</a>
</p>

<p align="center">
  <img alt="macOS 12+" src="https://img.shields.io/badge/macOS-12%2B-ffb340">
  <img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-a8691a">
  <img alt="VST3 / AU / Standalone" src="https://img.shields.io/badge/VST3%20%2F%20AU%20%2F%20Standalone-supported-2e2e34">
  <img alt="Licence AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-3fb950">
  <img alt="Release" src="https://img.shields.io/github/v/release/jayusop/SoundCompas?color=ffd48a">
</p>

<p align="center">
  <img src="docs/assets/screenshot.png" width="860" alt="SoundCompas">
</p>

---

**SoundCompas** est un module sonore virtuel gratuit inspiré du **Roland Sound Canvas SC-8850**. Il suit l'implémentation MIDI du SC-8850 — 64 parties, 4 ports, GS / GM / GM2, SysEx GS et NRPN — et transpose dans votre DAW sa façade demi-rack, son écran LCD ambre et sa molette. Le son provient de banques **SoundFont 2**, et **GeneralUser GS 2.0.3** — une banque compatible GS réalisée à partir d'instruments enregistrés — est fournie : il joue dès l'ouverture. Les fichiers MIDI à 64 parties écrits pour le SC-8850 sont lus tels quels.

> Configuration requise : macOS 12 ou ultérieur (Apple Silicon / Intel) ou Windows 10 / 11 (x64 / ARM64) · un DAW compatible VST3 ou AU, ou l'application autonome

## Installation

### macOS

1. Téléchargez `SoundCompas-macOS-Universal.zip` (ou `AppleSilicon` / `Intel`) depuis les [Releases](https://github.com/jayusop/SoundCompas/releases/latest) et décompressez-le.
2. Copiez les fichiers utilisés par votre DAW (dans le Finder, <kbd>⌘⇧G</kbd> ouvre un chemin).

   | Fichier | Emplacement |
   |---|---|
   | `SoundCompas.vst3` | `~/Library/Audio/Plug-Ins/VST3` |
   | `SoundCompas.component` | `~/Library/Audio/Plug-Ins/Components` (Logic, GarageBand) |
   | `SoundCompas.app` | `/Applications` (fonctionne sans DAW) |

3. Cette version personnelle n'est pas notariée par Apple ; macOS peut la signaler comme endommagée ou provenant d'un développeur non identifié. Levez la quarantaine dans le Terminal :
   ```bash
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/SoundCompas.vst3
   xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/Components/SoundCompas.component
   xattr -dr com.apple.quarantine /Applications/SoundCompas.app
   ```

4. Redémarrez votre DAW ou relancez l'analyse des plug-ins, puis chargez **SoundCompas** sur une piste d'instrument.

### Windows

> La version actuelle (0.1.0) ne contient que les builds macOS. Sous Windows, suivez la section [Code source et compilation](#code-source-et-compilation) ci-dessous, ou utilisez l'installateur lorsqu'une prochaine version le proposera.

1. Téléchargez et lancez l'installateur adapté à votre PC (x64 ou ARM64) depuis les [Releases](https://github.com/jayusop/SoundCompas/releases/latest).
2. Le VST3 est installé dans `C:\Program Files\Common Files\VST3\`. Relancez l'analyse des plug-ins dans votre DAW.

## Fonctionnalités

| Domaine | Fonctionnalités |
|---|---|
| Structure | 64 parties (A01–D16) sur 4 ports (A–D), canal de réception par partie, attribution de port SMF FF 21 |
| MIDI | SysEx GS (somme de contrôle vérifiée), NRPN GS, contrôleurs de son et RPN GM2, SysEx universels, SysEx d'affichage SC (texte et points 16×16) |
| Son | SoundFont 2 (modulateurs SF2 2.04, 24 bits sm24), banque GeneralUser GS 2.0.3 fournie par défaut, banques de superposition (piano dédié, etc.), repli sur le son « capital » GS |
| Réalisme | REALISM (OFF / LIGHT / NORMAL / RICH) — humanisation, dérive d'intonation, timbre selon la vélocité, résonance des étouffoirs du piano (88 cordes) |
| Moteur | Interpolation windowed-sinc à 24 points, rampes de gain par échantillon, filtre ZDF, 256 voix + 64 voix de fondu, limiteur à anticipation |
| Effets | 8 réverbérations, 8 chorus, 10 délais, égaliseur 2 bandes, 48 effets d'insertion |
| Façade | LCD ambre (4 couleurs de rétroéclairage), vumètres par partie, molette VALUE, lecteur SMF intégré, glisser-déposer `.sf2` / `.mid` |

## Banques de sons

**GeneralUser GS 2.0.3** de S. Christian Collins est livrée dans le paquet du plug-in comme banque par défaut — une banque compatible GS / SC-88 réalisée à partir d'instruments enregistrés, librement redistribuable. Au démarrage, SoundCompas charge le `.sf2` du premier dossier ci-dessous qui en contient un ; dans un même dossier, les banques GS passent en premier. Changez de banque à tout moment avec le bouton **SF2** ou par glisser-déposer ; le chemin est enregistré dans le projet du DAW.

1. `~/Library/Application Support/SoundCompas/SoundFonts/` (Windows : `%APPDATA%\SoundCompas\SoundFonts\`)
2. `Resources/SoundFonts/` dans le paquet du plug-in / de l'application (sous Windows, `SoundFonts\` à côté du `.exe`) — GeneralUser GS
3. `~/Library/Application Support/Tablarion/SoundFonts/` (banque GM de Tablarion / RSE-VST)
4. La banque GM intégrée (formes d'onde synthétisées)

**Banques de superposition** : tout `.sf2` placé dans `SoundFonts/Overlays/` se superpose à la banque principale et ne remplace que les sons de même numéro. Ajoutez par exemple **Salamander Grand Piano** de [FreePats](https://freepats.zenvoid.org/) (Alexander Holm, CC-BY 3.0, environ 1,27 Go, non fourni) : seul le piano change. Niveau et dynamique sont ajustés automatiquement ; activez-la ou non via SYSTEM ▸ OVERLAY.

## Code source et compilation

L'intégralité du code source est publiée dans le dépôt [SoundCompas-Dev](https://github.com/jayusop/SoundCompas-Dev). Il faut CMake 3.22 ou ultérieur ; `setup.sh` télécharge JUCE 8.0.9.

```bash
# macOS
brew install cmake
git clone https://github.com/jayusop/SoundCompas-Dev.git
cd SoundCompas-Dev
./setup.sh                 # génère build/SoundCompas.xcodeproj
./build.sh universal       # applesilicon | intel | all | dist
```

```bat
:: Windows (Visual Studio 2022, CMake, Git)
build-windows.bat          :: x64
build-windows.bat arm64    :: ARM64
```

## Licence

**Gratuit**, distribué sous **GNU AGPL v3 ou ultérieure**.

- Utilisation libre pour des travaux personnels comme commerciaux ; la musique et l'audio que vous créez vous appartiennent. La banque par défaut GeneralUser GS est elle aussi libre pour la musique commerciale. (Les SoundFonts que vous ajoutez relèvent de leur propre licence.)
- Si vous modifiez ou redistribuez le plug-in lui-même, vous devez publier l'intégralité du code source et conserver l'AGPLv3.
- Utilise JUCE 8.0.9 (AGPLv3) et le SDK VST3 de Steinberg 3.7.12 (GPLv3) sous leurs licences libres. La banque GeneralUser GS 2.0.3 fournie relève de la GeneralUser GS License v2.0 (utilisation, modification et redistribution libres).

Texte intégral : [LICENSE](LICENSE) (original anglais) · [LICENSE.ko.md](LICENSE.ko.md) (résumé en coréen) · [Licences tierces](docs/THIRD_PARTY_NOTICES.txt)

SoundCompas est un projet indépendant, sans lien avec Roland Corporation, et ne contient aucun firmware, ROM ni échantillon Roland. Roland, Sound Canvas, SC-8850 et GS sont des marques de Roland Corporation, citées uniquement pour décrire l'inspiration et la compatibilité. VST est une marque déposée de Steinberg Media Technologies GmbH ; Audio Units et macOS sont des marques d'Apple Inc. ; SoundFont est une marque déposée de Creative Technology Ltd.

## Contact

- Signaler un bug : [Issues](https://github.com/jayusop/SoundCompas/issues) · e-mail jayusop@gmail.com

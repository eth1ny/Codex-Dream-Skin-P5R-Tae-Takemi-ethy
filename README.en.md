# Takemi Dream Skin · P5R Tae Takemi Theme

[简体中文](README.md)

A Persona 5 Royal / Tae Takemi theme for Codex Desktop, with red, white, and black styling, character artwork, glass message surfaces, and restyled native controls.

<img width="1726" alt="P5R Tae Takemi theme reference" src="https://github.com/user-attachments/assets/137595f2-2225-4cfd-9ba4-19b5d312bbbc" />

> **Current release: v1.5.26. Full-theme compatibility baseline: Codex Dream Skin 1.5.26.**
> v3 identifies this theme delivery batch. The release and bundled engine both use version 1.5.26 so the application's update checks remain consistent.
> All three options require Codex Desktop to be installed first.

[Download v1.5.26](https://github.com/eth1ny/Codex-Dream-Skin-P5R-Tae-Takemi-ethy/releases/tag/v1.5.26) · [Release notes](docs/releases/v1.5.26-en.md) · [Upstream project](https://github.com/Fei-Away/Codex-Dream-Skin)

## Which download should I choose?

The three downloads provide the same Tae Takemi theme. The difference is whether you use an existing theme manager or the standalone application.

| Download | Platform | Best suited to | Original Dream Skin required? |
| --- | --- | --- | --- |
| **TakemiDreamSkin-v3.zip** | Windows / macOS | Existing manager users who switch between themes and want to continue following upstream updates themselves | **Yes, version 1.5.26** |
| **TakemiDreamSkin-Setup-v1.5.26.exe** | Windows x64 | Users who want the Tae Takemi theme in a standalone installation with less manual adaptation | No; includes an independent manager and engine |
| **TakemiDreamSkin-v1.5.26.dmg** | macOS 13 or later | Mac users who want to install the theme as a normal application | No; includes an independent manager and engine |

**Already use Dream Skin and want to keep choosing between themes? Choose the ZIP. Prefer a standalone installation for this theme? Choose the EXE on Windows or the DMG on Mac.**

GitHub's automatically generated `Source code (zip/tar.gz)` downloads are developer sources, not the theme installer ZIP above. Download the corresponding file from the release's Assets.

## Option 1: ZIP with the original theme manager

### When to use it

Keep the original Codex Dream Skin theme library and workflow, adding Tae Takemi as another theme. This package contains the artwork, required compatibility files, and install/restore entry points. It does not contain a standalone manager, tests, or build caches.

Some full-theme effects require rendering capabilities not yet exposed by the original manager. The package therefore saves the base theme and installs two matching renderer files for **1.5.26**; it is more than a wallpaper-only skin.

### Windows installation

1. Install and open the original **Codex Dream Skin 1.5.26**.
2. Download `TakemiDreamSkin-v3.zip` and extract the entire archive.
3. Double-click `Windows/Install-Theme.bat` and check the completion message.
4. In the original manager's **Saved Themes**, select **P5R · Tae Takemi · v3** and click **Apply**.
5. If prompted to restart Codex, follow the prompt.

### Mac installation

1. Install the original **Codex Dream Skin 1.5.26** and fully extract the same ZIP.
2. Open `Mac/Install-Theme.command`.
3. In the original manager's saved themes, select **P5R · Tae Takemi · v3**, apply it, and follow any restart prompt.
4. If double-clicking reports a permission error after transferring the files, type `bash ` in Terminal, including the trailing space, drag the file into Terminal, and press Return.

The Windows entry point uses the original Dream Skin's bundled Node. On Mac, the installer looks for Node on PATH and then for Codex's bundled Node. If neither is available, Node.js 22 or later is required. Normal use does not require Xcode.

### Updates, restoration, and important details

- **Extract the package and run its installer first. Do not drag the entire ZIP into the manager's theme import dialog.** It includes compatibility installer files and is not the three-file theme ZIP accepted by the restricted importer.
- Installation does not switch your current theme. You must explicitly select and apply it in the manager.
- The installer backs up the original two renderer files before replacing them. Reinstalling does not overwrite the initial backup.
- An update to the original manager may replace these compatibility files. **This installer has only been verified for, and permits, 1.5.26.** It stops on unknown versions instead of overwriting them blindly.
- To remove the compatibility patch, run `Windows/Restore-Compatibility.bat` or `Mac/Restore-Compatibility.command`. If another update has changed the files, restoration refuses to overwrite them; reinstall the appropriate manager version instead.
- Restoring compatibility files and switching themes are separate actions. To return to the native appearance, also restore or pause the theme in the manager.

## Option 2: Standalone Windows EXE

### When to use it

Use the Tae Takemi theme without first installing the original manager or manually reapplying compatibility changes after each upstream manager update.

The installer includes an independent **Takemi Dream Skin** manager, a fixed engine version, and the required runtime. No separate Node or .NET installation is needed. Supports Windows 10 / 11 x64; Codex Desktop must still be installed.

### Installation and use

1. Download and run `TakemiDreamSkin-Setup-v1.5.26.exe`.
2. Complete the installation wizard and open **Takemi Dream Skin**.
3. Select the default Tae Takemi theme and click **Apply**. Follow a restart prompt if one appears.
4. Use Takemi Dream Skin to manage, pause, or restore the theme afterward.

It uses separate application and configuration directories and does not replace the original manager. The default installation directory is `%LOCALAPPDATA%/Programs/TakemiDreamSkin`; state is stored under `%LOCALAPPDATA%/TakemiDreamSkin`.

You can keep the original manager installed. Before switching between managers, pause/restore the theme in the current manager and quit it, so the two managers do not apply over each other.

## Option 3: Standalone Mac DMG

### When to use it

The Mac counterpart to the Windows EXE: a standalone Tae Takemi application that does not require the original Dream Skin manager.

### Installation and use

1. Download and open `TakemiDreamSkin-v1.5.26.dmg`.
2. Drag **Takemi Dream Skin.app** into **Applications**.
3. Open it from Applications, select the Tae Takemi theme in the menu-bar manager, and apply it.
4. Start or restart Codex when prompted.

The DMG contains a standalone macOS 13+ application. Installing and using it does not require Xcode or compiling the project yourself. Configuration is stored under `~/Library/Application Support/TakemiDreamSkin`; the engine is installed at `~/.codex/takemi-dream-skin`, separately from the original manager.

This project does not promise Apple Developer ID notarization. If macOS blocks the app, first verify its source and SHA-256, then use macOS's normal opening procedure for an application whose source you have confirmed; do not disable system security protections. As on Windows, do not let the original and standalone managers apply themes at the same time.

## What changed in v3?

- **Three delivery options**: a focused ZIP for the original manager, plus a standalone Windows EXE and Mac DMG.
- **Chat and Dot**: consistent glass reading surfaces, removing mismatched inner/outer backgrounds and duplicate paint while preserving native buttons, cards, and input interactions.
- **Home and Work pages**: fixes for Chat/Work switch width, centering within the conversation area, and top-edge crowding; refined Work headings, composer borders, and suggestions.
- **Settings**: consistent card styling and text readability, including profile, app snapshots, and code-review pages.
- **Sidebar and new tabs**: red decoration retained for project folders and removed from ordinary conversation rows; updated new-tab search and feature cards.
- **Windows icon**: a separate P5R character icon derived from the background artwork.
- **Maintenance**: shared rendering sources across both platforms, layout regression tests, and compatibility install/restore checks. The standalone edition pins its engine to reduce interference from original-manager upgrades.

## Compatibility and updates

| Item | Current scope |
| --- | --- |
| This repository's release | **v1.5.26** |
| Upstream engine baseline | **Codex Dream Skin 1.5.26** |
| Full ZIP adaptation | Original Dream Skin **1.5.26**, Windows / macOS |
| Standalone Windows edition | Windows 10 / 11 x64; bundled 1.5.26 engine |
| Standalone Mac edition | macOS 13+; bundled 1.5.26 engine |
| Live Codex checks | Windows baseline 26.1201.5006.0; an earlier Mac candidate was confirmed by the user. The final DMG is rebuilt from release sources and checked before publication. |

The standalone edition reduces the risk of an original-manager update replacing theme enhancements. **It does not guarantee permanent compatibility with every future Codex interface redesign.** If a Codex update causes layout or application problems, pause the theme and use a verified update from this project.

The 1.5.20 / 1.5.21 / 1.5.22 / 1.5.25 versions listed in earlier READMEs are historical compatibility information, not supported targets for this v3 installer. Older releases remain available in Releases; choose a v3 installation method using this page.

## Verify downloads

The release provides `SHA256SUMS.txt` for the three download files:

- Windows PowerShell: `Get-FileHash .\DOWNLOADED_FILE -Algorithm SHA256`
- macOS Terminal: `shasum -a 256 DOWNLOADED_FILE`

Compare the result with the corresponding line in the checksum file. After extracting the ZIP, `FILE-HASHES.json` also records checksums for the files inside it.

## Sources and acknowledgments

- `runtime/`: shared renderer and stylesheet sources.
- `windows/`, `macos/`: standalone applications and native build tools.
- `theme-package/`: theme assets, compatibility files, and install/restore entry points for the focused ZIP.
- `docs/releases/`: Chinese and English release notes.

Maintained using the open-source implementation of [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin), retaining its license and notices. Rights to P5R / Tae Takemi characters and works belong to their respective owners. This is a community theme and is not officially affiliated with Atlus, SEGA, or OpenAI.

# Codex Dream Skin · Persona 5 Royal (P5R) · Tae Takemi Theme

[简体中文](./README.md)

**An immersive Persona 5 Royal / Tae Takemi-inspired theme for Codex.**  
P5R red, white, and black visuals · Native control restyling · Static low-overhead design · Chinese and English title support
<img width="1726" height="1261" alt="002" src="https://github.com/user-attachments/assets/137595f2-2225-4cfd-9ba4-19b5d312bbbc" />

[P5R · Tae Takemi Theme Background](./p5r-tae-takemi-ethy-theme/background.webp)

> Current theme version: `v1.3.7`. The full Windows and macOS runtime patches currently support **Codex Dream Skin 1.5.20 / 1.5.21 / 1.5.22 / 1.5.25**.

After upgrading Dream Skin, rerun the theme installer to restore the full appearance.

This project is an independently maintained fork based on [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin), focused on the Persona 5 Royal / Tae Takemi visual style, interface readability hierarchy, low-overhead static presentation, and theme localization.

The v1.3.7 release files are located directly in the repository root, including the base theme, full visual override styles, and the one-click Windows installer.

## Features

- Redesigns the visual presentation of the Codex Desktop home page, sidebar, composer, chat content, reasoning / thinking sections, and tool details around **Persona 5 Royal / Tae Takemi**.
- Uses a P5R-inspired red, white, and black visual hierarchy while preserving Codex's native controls and interaction logic.
- Adds dark reading overlays to Chat, Codex content, Reasoning / Thinking, and expanded tool details to improve text readability over complex backgrounds.
- Uses one P5R Floating Surface for tooltips, history hover cards, and Radix menus. Selectors rely on semantic attributes rather than localized UI text.
- Uses a single dark terminal reading layer that preserves ANSI colors and native xterm behavior without stacking near-black backgrounds.
- Sidebar decoration is implemented primarily with CSS and follows the native sidebar's expanded / collapsed state.
- The current release uses a **static low-overhead design**. Animated character overlays, HUD animations, automatic message flashing, and other extra animated resources from earlier experiments have been removed.
- Theme titles refresh when the runtime `lang` value changes after switching languages. Other native Codex text continues to be handled by Codex's own localization system.

## Installation

### Windows: One-click full theme installation

The full theme currently supports **Codex Dream Skin 1.5.20 / 1.5.21 / 1.5.22 / 1.5.25**.

1. Install and launch Codex Dream Skin from [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin).
2. Confirm that both Codex Desktop and Dream Skin open normally.
3. Download this repository as a ZIP and extract it anywhere.
4. **Double-click `Install-Takemi-Theme.bat` in the repository root.**
5. After installation completes, open **Saved Themes** from the Dream Skin tray menu and select **P5R · Tae Takemi · ethy**.
6. Restart or refresh Codex.

The batch file calls `apply-takemi-runtime.ps1` from the same directory. The script automatically checks the Dream Skin runtime version. The installer validates the runtime structure and syntax rather than rejecting a particular version; unsupported structure fails safely.

During installation, the following local Dream Skin runtime location is modified:

```text
%LOCALAPPDATA%\CodexDreamSkin\engine
```

The theme is also copied into Dream Skin's local theme directory.

Before the runtime is modified for the first time, the installer automatically creates:

```text
%LOCALAPPDATA%\CodexDreamSkin\backups\p5r-tae-takemi-ethy\<runtime-version>\
```

This directory stores the original runtime files.

> After Dream Skin is updated to a newer version, bypassing the version check is not recommended. Revalidate the runtime structure, DOM selectors, and visual overrides before declaring support for the new version.

### macOS: One-click full theme installation

Install and launch Codex Dream Skin 1.5.20 / 1.5.21 / 1.5.22 / 1.5.25 first, then double-click the following file inside the repository's `macos` folder:

```text
Install-Takemi-Theme.command
```

### 🍎 macOS Installation Troubleshooting

If double-clicking `Install-Takemi-Theme.command` shows **“You do not have appropriate access privileges”** or `Permission denied`, follow these steps.

**Step 1: Give the installer permission to run**

1. Open the built-in **Terminal** app on your Mac.

2. Copy and paste the following command into Terminal:

   `chmod +x`

3. Press the **Space bar** once after the command.

4. In Finder, locate `Install-Takemi-Theme.command`, then **drag the file into the Terminal window**.

5. Press **Enter / Return**.

If Terminal shows no output or error, that is normal and means the permission was set successfully.

**Step 2: Start the installer**

Return to Finder and **double-click `Install-Takemi-Theme.command`** to launch the theme installer.

If you prefer to launch it directly from Terminal, drag the file into Terminal again and press Enter / Return.

✅ **You normally only need to set this permission once. After that, you should be able to launch it by double-clicking without repeating these steps.**

*Note: Only run installer files downloaded from sources you trust. If macOS shows a developer security verification warning, follow the separate security instructions provided by macOS.*

The installer automatically backs up the runtime, installs the theme, applies it immediately, and verifies the result.

Terminal installation:

```bash
./macos/apply-takemi-runtime-macos.sh --screenshot ./macos/local-evidence/takemi.png
```

Check compatibility without writing any changes:

```bash
./macos/apply-takemi-runtime-macos.sh --dry-run
```

Restore the original Dream Skin runtime while keeping the base Tae Takemi theme:

```bash
./macos/restore-takemi-runtime-macos.sh
```

## Current Compatibility

| Item | Status |
| --- | --- |
| Theme version | `v1.3.7` |
| Windows full runtime theme | ✅ Verified with Dream Skin `1.5.20 / 1.5.21 / 1.5.22 / 1.5.25` |
| Windows base theme ZIP | ✅ |
| macOS base theme ZIP | ✅ |
| macOS full runtime theme | ✅ Complete |

## Updates and Recovery

- Keep a copy of the current working version before updating the theme.
- On its first run, `apply-takemi-runtime.ps1` stores the original Dream Skin runtime under the Dream Skin state directory. Generated runtime backups are not stored or maintained in the repository.
- After a major Dream Skin update, re-adapt and verify the theme patch instead of reusing an older runtime patch unchanged.
- If the full runtime theme encounters compatibility issues, restore or reinstall the original Dream Skin first, then use the base theme ZIP if needed.

## Technical Notes and Security

- This theme does not modify the official Codex Desktop binaries.
- It does not modify the official app signature, `WindowsApps` permissions, or `app.asar`.
- The full Windows setup modifies Dream Skin's local runtime copy under `%LOCALAPPDATA%\CodexDreamSkin`.
- The runtime patch saves backups of the original files before making changes.
- Dream Skin communicates with the Codex renderer through local loopback CDP. A loopback address should not be treated as equivalent to authentication.
- For the complete security boundary covering CDP, theme ZIPs, Safe CSS, file validation, and the local runtime, see the upstream [`SECURITY.md`](./SECURITY.md).

## Development and Maintenance

The theme currently consists of three main parts:

### Base Theme

[`p5r-tae-takemi-ethy-theme/`](./p5r-tae-takemi-ethy-theme/)

### Full P5R Visual Override

[`takemi-runtime-override.css`](./takemi-runtime-override.css)

### Windows Runtime Patch

[`apply-takemi-runtime.ps1`](./apply-takemi-runtime.ps1)

`takemi-runtime-override.css` and `p5r-tae-takemi-ethy-theme/` are the single cross-platform visual sources for Windows and macOS. `macos/` only contains platform installers, restore logic, and renderer hooks; it no longer carries duplicate CSS, theme assets, or runtime backups. Floating UI is located through renderer selector contracts and shared CSS surface primitives, so a future Codex DOM change should be handled by updating the affected contract instead of adding page- or language-specific patches.

## License and Disclaimer

- This project is based on [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin) and retains the original project's MIT license and author attribution.
- This is not an official OpenAI product. Codex and related rights belong to their respective rights holders.
- Persona 5 Royal, Tae Takemi, and all related character names, likenesses, assets, and trademarks belong to their respective rights holders.
- This theme is an unofficial fan creation. This repository does not grant commercial usage rights for any related character assets.

## Acknowledgements

- Original project: [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin)

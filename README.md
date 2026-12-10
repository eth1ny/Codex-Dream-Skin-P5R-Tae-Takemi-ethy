# Takemi Dream Skin · P5R 武见妙主题

[English](README.en.md)

为 Codex 桌面端制作的 Persona 5 Royal / 武见妙主题：红白黑视觉、人物背景、玻璃质感消息区与原生控件换肤。

<img width="1726" alt="P5R 武见妙主题效果参考" src="https://github.com/user-attachments/assets/137595f2-2225-4cfd-9ba4-19b5d312bbbc" />

> **当前正式版本：v1.5.26。完整主题适配基线：Codex Codex Dream Skin 1.5.26。**
> v3 表示本次三种交付方式的主题批次；正式发行号与内置引擎版本统一为 1.5.26，保证应用更新检测一致。
> 三种方式均需要先安装 Codex 桌面应用。

[下载 v1.5.26](https://github.com/eth1ny/Codex-Dream-Skin-P5R-Tae-Takemi-ethy/releases/tag/v1.5.26) · [本次更新](docs/releases/v1.5.26.md) · [上游项目](https://github.com/Fei-Away/Codex-Dream-Skin)

## 选哪一种？

三个下载提供同一套武见妙主题，区别在于是否使用你现有的主题管理器。

| 下载 | 适用系统 | 适合谁 | 是否需要原版 Codex Dream Skin |
| --- | --- | --- | --- |
| **TakemiDreamSkin-v3.zip** | Windows / macOS | 已在使用原版管理器、经常切换皮肤，希望继续自行跟进上游的人 | **需要 1.5.26** |
| **TakemiDreamSkin-Setup-v1.5.26.exe** | Windows x64 | 希望安装后直接使用武见妙主题，减少手动适配的人 | 不需要，已包含独立管理器和引擎 |
| **TakemiDreamSkin-v1.5.26.dmg** | macOS 13 及以上 | 希望像安装普通 Mac 应用一样使用这套主题的人 | 不需要，已包含独立管理器和引擎 |

**已有 Codex Dream Skin、想保留多主题选择：下载 ZIP。只想稳定使用这一套主题：Windows 下载 EXE，Mac 下载 DMG。**

GitHub 自动生成的 `Source code (zip/tar.gz)` 是开发源码，不是上述纯净主题安装包。请从 Release 的 Assets 下载对应文件。

## 方法一：ZIP，继续使用原版主题管理器

### 适用情况

保留原版 Codex Dream Skin 的主题库和使用习惯，将武见妙作为其中一个主题。安装包只包含主题素材、必要的兼容文件和安装/恢复入口，不包含独立管理器、测试文件或构建缓存。

完整外观需要少量原版管理器尚未开放的渲染能力。因此，此包既保存基础主题，也会为 **1.5.26** 安装配套的两份渲染文件；并非只有一张背景图的普通皮肤。

### Windows 安装

1. 安装并打开原版 **Codex Codex Dream Skin 1.5.26**。
2. 下载 `TakemiDreamSkin-v3.zip`，完整解压。
3. 双击解压目录内 `Windows/Install-Theme.bat`，查看完成提示。
4. 在原版 Codex Dream Skin 的 **Saved Themes / 已保存主题** 中选择 **P5R · Tae Takemi · v3**，点击 **应用**。
5. 如果应用提示需要重启 Codex，按提示完成。

### Mac 安装

1. 安装原版 **Codex Codex Dream Skin 1.5.26**，完整解压同一份 ZIP。
2. 打开 `Mac/Install-Theme.command`。
3. 在原版 Codex Dream Skin 的已保存主题中选择 **P5R · Tae Takemi · v3**，点击应用，按提示完成重启。
4. 若传输后双击提示没有执行权限，在终端输入 `bash `（末尾留一个空格），把该文件拖入终端，再回车。

Windows 入口使用原版 Codex Dream Skin 自带的 Node；Mac 优先查找已安装的 Node，再查找 Codex / ChatGPT 应用内的 Node。Mac 若找不到可用环境，需要 Node.js 22 或更高版本。普通使用不需要 Xcode。

### 升级、恢复与注意事项

- **先解压并运行安装入口，不要把整个 ZIP 拖入管理器的“导入主题”窗口。** 它包含兼容安装文件，不是受限导入器只接受的三文件主题 ZIP。
- 安装不会替你切换当前主题，仍需在管理器中明确选择并应用。
- 安装器先备份原版两份渲染文件；重复安装不会覆盖最初的备份。
- 原版管理器升级可能覆盖这些兼容文件。**本次只验证并允许 1.5.26**；未知版本会停止安装，避免盲目覆盖。
- 需要撤销兼容补丁时，Windows 运行 `Windows/Restore-Compatibility.bat`，Mac 运行 `Mac/Restore-Compatibility.command`。如果文件已被其他升级修改，恢复器会拒绝覆盖，请使用对应版本重新安装管理器。
- 恢复兼容文件与切换主题是两件事；需要原生外观时，同时在管理器里恢复或暂停主题。

## 方法二：Windows EXE，独立安装使用

### 适用情况

不想先安装原版管理器，也不想每次上游更新后手动重新适配，希望直接使用武见妙主题。

安装程序包含独立的 **Takemi Dream Skin** 管理器、固定版本引擎及运行环境，无需另装 Node 或 .NET。支持 Windows 10 / 11 x64；仍需已安装 Codex 桌面应用。

### 安装与使用

1. 下载并运行 `TakemiDreamSkin-Setup-v1.5.26.exe`。
2. 按安装向导完成安装，打开 **Takemi Dream Skin**。
3. 选择默认武见妙主题，点击 **应用**；需要重启时按提示操作。
4. 后续通过 Takemi Dream Skin 管理、暂停或恢复主题。

它使用独立的应用和配置目录，不替换原版主题管理器。安装位置默认为当前用户的 `%LOCALAPPDATA%/Programs/TakemiDreamSkin`，状态位于 `%LOCALAPPDATA%/TakemiDreamSkin`。

原版管理器可以保留。切换使用方式前，请先在当前管理器中暂停/恢复主题并退出，避免两个管理器同时应用、互相覆盖。

## 方法三：Mac DMG，独立应用

### 适用情况

与 Windows EXE 对应，适合希望直接安装独立武见妙主题应用的 Mac 用户，不需要先安装原版 Codex Dream Skin。

### 安装与使用

1. 下载 `TakemiDreamSkin-v1.5.26.dmg` 并打开。
2. 将 **Takemi Dream Skin.app** 拖入 **Applications / 应用程序**。
3. 从应用程序中打开它，在菜单栏管理器内选择武见妙主题并应用。
4. 根据提示启动或重启 Codex。

DMG 为 macOS 13+ 的独立应用；安装使用不需要 Xcode，也不需要自行编译。应用配置位于 `~/Library/Application Support/TakemiDreamSkin`，引擎位于 `~/.codex/takemi-dream-skin`，与原版管理器分开。

本项目未提供 Apple Developer ID 公证承诺。遇到系统拦截时，应先核对来源和 SHA-256，再按 macOS 对已确认来源应用的正常打开流程处理；不要关闭系统安全保护。与 Windows 一样，请勿同时让原版管理器与独立版应用主题。

## v3 这次改了什么？

- **三种交付**：保留适合原版管理器的纯净 ZIP，同时提供 Windows EXE 与 Mac DMG，用户自行选择。
- **聊天与 Dot**：统一玻璃质感阅读背景，消除消息内外层深浅不一及重复底色；保留按钮、卡片和输入交互。
- **首页与工作页**：修复聊天/工作切换按钮宽度、对话区域内居中与顶部挤压；优化工作页标题、输入框边框及推荐项。
- **设置页**：统一卡片和文字可读性，补齐个人资料、应用快照、代码审查页面。
- **侧栏与新标签页**：项目文件夹保留红色装饰，普通对话移除前置红色装饰；调整新标签页搜索框及功能卡片。
- **Windows 图标**：改用取自人物背景、具有 P5R 风格的独立图标。
- **维护方式**：共享维护双端渲染源，加入布局回归与兼容安装/恢复校验；独立版固定引擎，减少被原版管理器升级覆盖的情况。

## 兼容范围与更新方式

| 项目 | 当前说明 |
| --- | --- |
| 本仓库发行版本 | **v1.5.26** |
| 上游引擎基线 | **Codex Codex Dream Skin 1.5.26** |
| ZIP 的完整适配 | 原版 Codex Dream Skin **1.5.26**，Windows / macOS |
| Windows 独立版 | Windows 10 / 11 x64，内置 1.5.26 引擎 |
| Mac 独立版 | macOS 13+，内置 1.5.26 引擎 |
| Codex 实机验证 | Windows 验证基线 26.1201.5006.0；Mac 发布包已由使用者实机确认 |

独立版减少了“原版主题管理器升级覆盖增强文件”的影响，**不代表可以永久兼容所有未来 Codex 界面重构**。Codex 更新后若出现错位或无法应用，应先暂停主题，使用本项目验证后的更新版本。

旧版 README 中的 1.5.20 / 1.5.21 / 1.5.22 / 1.5.25 属于历史适配范围，不能据此推断本次 v3 安装器支持这些版本。旧发行保留在 Releases，升级 v3 请按本页选择安装方式。

## 校验下载

Release 提供 `SHA256SUMS.txt`，用于核对三个下载文件：

- Windows PowerShell：`Get-FileHash .\下载文件名 -Algorithm SHA256`
- macOS 终端：`shasum -a 256 下载文件名`

将结果与校验文件对应行比较。解压 ZIP 后的 `FILE-HASHES.json` 另外记录包内文件摘要。

## 源码与致谢

- `runtime/`：共享渲染和样式源。
- `windows/`、`macos/`：独立应用及原生构建工具。
- `theme-package/`：纯净 ZIP 对应的主题、兼容文件和安装/恢复入口。
- `docs/releases/`：中英文版本记录。

基于 [Fei-Away/Codex-Dream-Skin](https://github.com/Fei-Away/Codex-Dream-Skin) 的开源实现维护，保留其许可证与声明；P5R / 武见妙相关角色和作品权利归原权利方。本项目是社区主题，与 Atlus、SEGA 或 OpenAI 无官方隶属关系。

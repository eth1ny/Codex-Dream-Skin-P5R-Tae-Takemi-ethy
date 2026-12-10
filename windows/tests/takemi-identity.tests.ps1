[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
. (Join-Path $root 'scripts\common-windows.ps1')
. (Join-Path $root 'scripts\theme-windows.ps1')
$paths = Get-DreamSkinThemePaths
$expected = Join-Path $env:LOCALAPPDATA 'TakemiDreamSkin'
if ($paths.Root -cne $expected) { throw 'Takemi uses the upstream state directory.' }
if ((Get-DreamSkinRuntimeEnginePaths).Root -cne (Join-Path $expected 'engine')) { throw 'Managed engine path is not isolated.' }
$definition = [IO.File]::ReadAllText((Join-Path $root 'installer\codex-dream-skin.iss'))
foreach ($value in @('AppId={{A4C15B72-8E19-4F88-B3E1-C9D50B7D5A42}', 'DefaultDirName={localappdata}\Programs\TakemiDreamSkin', 'Software\Classes\takemidreamskin', 'eth1ny/Codex-Dream-Skin-P5R-Tae-Takemi-ethy/releases')) {
  if (-not $definition.Contains($value)) { throw "Missing product identity: $value" }
}
if ($definition.Contains('DCCDAF1A-9ACD-4AAB-B55B-DF17EB2CDA2E') -or $definition.Contains('Software\Classes\dreamskin')) { throw 'Installer still owns an upstream product identity.' }
if ((Resolve-DreamSkinCommunityApplyUri -Uri 'takemidreamskin://apply?version=ver_1234abcd') -cne 'ver_1234abcd') { throw 'Own deep link did not resolve.' }
$rejected = $false
try { Resolve-DreamSkinCommunityApplyUri -Uri 'dreamskin://apply?version=ver_1234abcd' | Out-Null } catch { $rejected = $true }
if (-not $rejected) { throw 'Upstream deep links are accepted by the Takemi handler.' }
foreach ($name in @('install-dream-skin.ps1','start-dream-skin.ps1','restore-dream-skin.ps1','verify-dream-skin.ps1','tray-dream-skin.ps1')) {
  $tokens=$null;$errors=$null
  $ast=[Management.Automation.Language.Parser]::ParseFile((Join-Path $root "scripts\$name"),[ref]$tokens,[ref]$errors)
  if ($errors.Count) { throw 'Entry syntax failed.' }
  $port=$ast.ParamBlock.Parameters | Where-Object { $_.Name.VariablePath.UserPath -ceq 'Port' }
  if ($port.DefaultValue.Value -ne 9435) { throw "$name shares the upstream default debug port." }
}
$common = [IO.File]::ReadAllText((Join-Path $root 'scripts\common-windows.ps1'))
foreach ($value in @('Local\TakemiDreamSkin.$sid.Operation','Local\TakemiDreamSkin.$sid.ThemeManager','TakemiDreamSkin.ThemeManager.exe',"'OpenAI.Codex'","'app\ChatGPT.exe'")) {
  if (-not $common.Contains($value)) { throw "Missing isolated IPC or preserved official application guard: $value" }
}
$app = [IO.File]::ReadAllText((Join-Path $root 'theme-manager\App\Program.cs'))
$project = [IO.File]::ReadAllText((Join-Path $root 'theme-manager\App\DreamSkin.ThemeManager.csproj'))
if (-not $app.Contains('"TakemiDreamSkin"') -or -not $project.Contains('<AssemblyName>TakemiDreamSkin.ThemeManager</AssemblyName>')) { throw 'Native manager identity is shared.' }
Write-Host 'PASS: Takemi installation/state, registry, IPC, updater, manager and default port are isolated; official Codex identity checks remain.'

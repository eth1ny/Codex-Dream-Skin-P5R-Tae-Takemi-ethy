import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import test from 'node:test';

const read = relative => fs.readFile(new URL('../' + relative, import.meta.url), 'utf8');

test('Takemi manager registers its own app and URL identity', async () => {
  const plist = await read('menubar-app/Resources/Info.plist.template');
  assert.match(plist, /<string>Takemi Dream Skin<\/string>/);
  assert.match(plist, /<string>com\.ethy\.takemi-dream-skin\.menubar<\/string>/);
  assert.match(plist, /<string>takemidreamskin<\/string>/);
  assert.doesNotMatch(plist, /<string>dreamskin<\/string>/);
});

test('installed engine and state are isolated while official client verification stays intact', async () => {
  const source = await read('scripts/common-macos.sh');
  assert.match(source, /INSTALL_ROOT="\$HOME\/\.codex\/takemi-dream-skin"/);
  assert.match(source, /STATE_ROOT="\$HOME\/Library\/Application Support\/TakemiDreamSkin"/);
  assert.match(source, /CODEX_APP_JOB_LABEL="com\.ethy\.takemi-dream-skin\.app"/);
  assert.match(source, /INJECTOR_JOB_LABEL="com\.ethy\.takemi-dream-skin\.injector"/);
  assert.match(source, /EXPECTED_CODEX_TEAM_ID="2DC432GLL2"/);
  assert.match(source, /com\.openai\.codex/);
  assert.doesNotMatch(source, /Application Support\/CodexDreamSkinStudio/);
});

test('native manager and helper scripts agree on the Takemi state directory', async () => {
  for (const relative of ['scripts/apply-from-menubar-macos.sh', 'scripts/status-dream-skin-macos.sh', 'menubar-app/Sources/CodexDreamSkinMenuBar/AppDelegate.swift']) {
    const source = await read(relative);
    assert.match(source, /Application Support\/TakemiDreamSkin/, relative);
    assert.doesNotMatch(source, /Application Support\/CodexDreamSkinStudio/, relative);
  }
});

test('update checks use the downstream release channel, including native fallbacks', async () => {
  for (const relative of ['scripts/check-update-macos.sh', 'menubar-app/Sources/CodexDreamSkinMenuBar/AppDelegate.swift']) {
    const source = await read(relative);
    assert.match(source, /eth1ny\/Codex-Dream-Skin-P5R-Tae-Takemi-ethy/, relative);
    assert.doesNotMatch(source, /Fei-Away\/Codex-Dream-Skin\/releases/, relative);
  }
});

test('independent default debug port does not remove live state overrides', async () => {
  assert.match(await read('scripts/injector.mjs'), /port: 9441,/);
  const source = await read('scripts/switch-theme-macos.sh');
  assert.match(source, /PORT=9441/);
  assert.match(source, /state_field port/);
});

test('native completeness checks require the full bundled Takemi preset', async () => {
  const source = await read('menubar-app/Sources/CodexDreamSkinMenuBar/AppDelegate.swift');
  for (const name of ['theme.json', 'theme.css', 'background.webp']) {
    assert.ok(source.includes('presets/preset-takemi-default/' + name));
  }
  assert.ok(source.includes('assets/background.webp'));
  assert.ok(source.includes('assets/theme.css'));
  assert.doesNotMatch(source, /presets\/preset-gothic-void-crusade/);
});

test('legacy plugin migration cannot disable the upstream SwiftBar plugin', async () => {
  const source = await read('menubar-app/Sources/CodexDreamSkinMenuBar/AppDelegate.swift');
  assert.ok(source.includes('takemi_dream_skin.10s.sh'));
  assert.ok(!source.includes('codex_dream_skin.10s.sh'));
});

test('own deep links retain the fixed-origin bounded community contract', async () => {
  const source = await read('menubar-app/Sources/DreamSkinCore/CommunityThemeLink.swift');
  assert.ok(source.includes('^takemidreamskin://apply'));
  assert.ok(source.includes('https://api.dreamskin.cc'));
  assert.ok(source.includes('32 * 1024 * 1024'));
});

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {assertPlainPath, contained, readBounded, projectRoot, THEME_ID} from './paths.mjs';

export async function validateTheme(engineRoot, source = path.join(projectRoot, 'theme')) {
  assertPlainPath(engineRoot);
  const theme = JSON.parse(readBounded(path.join(source, 'theme.json')).toString('utf8'));
  if (theme.schemaVersion !== 1 || theme.id !== THEME_ID || theme.image !== 'background.webp') throw new Error('Unexpected theme identity or image path.');
  const css = readBounded(path.join(source, 'theme.css'));
  readBounded(path.join(source, theme.image), 10 * 1024 * 1024);
  const validatorPath = path.join(engineRoot, 'assets', 'safe-css-validator.mjs');
  assertPlainPath(validatorPath);
  const validator = await import(pathToFileURL(validatorPath));
  if (typeof validator.decodeAndValidateSafeCss !== 'function') throw new Error('Upstream Safe CSS capability is unavailable; no installation performed.');
  const validation = validator.decodeAndValidateSafeCss(css);
  return {theme, validation: validation.validation};
}

export async function installTheme({engineRoot, stateRoot, source = path.join(projectRoot, 'theme'), dryRun = false}) {
  await validateTheme(engineRoot, source);
  const root = assertPlainPath(stateRoot);
  const themes = contained(root, path.join(root, 'themes'));
  const destination = contained(themes, path.join(themes, THEME_ID));
  const relativeEngine = path.relative(path.resolve(engineRoot), destination);
  if (!relativeEngine || (!relativeEngine.startsWith('..' + path.sep) && relativeEngine !== '..' && !path.isAbsolute(relativeEngine))) {
    throw new Error('Theme destination cannot be inside the upstream engine.');
  }
  if (fs.existsSync(destination)) {
    const existing = JSON.parse(readBounded(path.join(destination, 'theme.json')).toString());
    if (existing.id !== THEME_ID) throw new Error('Saved theme identity does not match; preserved without changes.');
  }
  if (dryRun) return {mode: 'dry-run', themeId: THEME_ID, engineModified: false, activeThemeModified: false};
  fs.mkdirSync(themes, {recursive: true});
  const token = crypto.randomUUID();
  const stage = contained(themes, path.join(themes, '.takemi-stage-' + token));
  const backups = contained(root, path.join(root, 'takemi-opt-backups'));
  fs.mkdirSync(backups, {recursive: true});
  const backup = contained(backups, path.join(backups, token));
  fs.mkdirSync(stage);
  let moved = false;
  try {
    for (const name of ['theme.json', 'theme.css', 'background.webp']) {
      fs.copyFileSync(path.join(source, name), path.join(stage, name), fs.constants.COPYFILE_EXCL);
    }
    await validateTheme(engineRoot, stage);
    if (fs.existsSync(destination)) {fs.renameSync(destination, backup); moved = true;}
    try {fs.renameSync(stage, destination);} catch (error) {
      if (moved) fs.renameSync(backup, destination);
      throw error;
    }
  } finally {
    if (fs.existsSync(stage)) fs.rmSync(contained(themes, stage), {recursive: true});
  }
  return {mode: 'saved', themeId: THEME_ID, engineModified: false, activeThemeModified: false, previousThemeBackedUp: moved,
    next: 'Select P5R · Tae Takemi · v3 in Dream Skin Saved Themes, then Apply.'};
}

export async function restoreSavedTheme({engineRoot, stateRoot}) {
  const backups = contained(stateRoot, path.join(stateRoot, 'takemi-opt-backups'));
  const candidates = fs.readdirSync(backups).map(name => contained(backups, path.join(backups, name)))
    .filter(file => fs.statSync(file).isDirectory()).sort((a,b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  if (!candidates.length) throw new Error('No saved OPT theme backup is available.');
  return installTheme({engineRoot, stateRoot, source: candidates[0]});
}

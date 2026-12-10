import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const THEME_ID = 'p5r-tae-takemi-ethy-opt';
export function defaults(platform = process.platform, home = os.homedir(), env = process.env) {
  if (!['win32', 'darwin'].includes(platform)) throw new Error('Supported platforms: Windows and macOS.');
  const stateRoot = platform === 'win32'
    ? path.join(env.LOCALAPPDATA || path.join(home, 'AppData', 'Local'), 'CodexDreamSkin')
    : path.join(home, 'Library', 'Application Support', 'CodexDreamSkinStudio');
  return {stateRoot, engineRoot: platform === 'win32' ? path.join(stateRoot, 'engine') : path.join(home, '.codex', 'codex-dream-skin-studio')};
}
export function assertPlainPath(target) {
  const absolute = path.resolve(target);
  let current = path.parse(absolute).root;
  for (const piece of absolute.slice(current.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, piece);
    const stat = fs.lstatSync(current, {throwIfNoEntry: false});
    if (stat?.isSymbolicLink()) throw new Error('Links and redirected managed paths are not supported.');
  }
  return absolute;
}
export function contained(root, target) {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) throw new Error('Managed target must stay inside its parent.');
  return assertPlainPath(target);
}
export function readBounded(file, limit = 256 * 1024) {
  assertPlainPath(file);
  const stat = fs.statSync(file);
  if (!stat.isFile() || stat.size < 1 || stat.size > limit) throw new Error('Invalid or oversized local input.');
  const bytes = fs.readFileSync(file);
  if (bytes.length > limit) throw new Error('Local input exceeds its byte limit.');
  return bytes;
}

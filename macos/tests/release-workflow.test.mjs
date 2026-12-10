import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import test from 'node:test';

const read=async name=>(await fs.readFile(new URL('../../.github/workflows/'+name,import.meta.url),'utf8')).replace(/\r\n/g,'\n');
const release=await read('release.yml');
const ci=await read('ci.yml');

test('downstream release verification is manual and cannot create or overwrite public releases',()=>{
  const events=release.split(/^on:\n/m)[1]?.split(/^permissions:/m)[0];
  assert.ok(events,'Explicit release event block is required');
  assert.match(events,/^  workflow_dispatch:\s*$/m);
  assert.doesNotMatch(events,/^  (push|pull_request|pull_request_target|release|workflow_run|schedule):/m);
  assert.match(release,/^permissions:\n  contents: read\s*$/m);
  assert.doesNotMatch(release,/contents: write|actions: write|pull-requests: write|secrets\.|GH_TOKEN|GITHUB_TOKEN/);
  assert.doesNotMatch(release,/gh release (create|upload|edit|delete)|git (tag|push)|softprops\/action-gh-release|ncipollo\/release-action/);
  assert.doesNotMatch(release,/refs\/tags|VERSION=.*VERSION|tag_name:/);
});

test('manual verification checks the synchronized runtime and reviewed downstream package',()=>{
  assert.match(release,/node tools\/sync-runtime-assets\.mjs --check/);
  assert.match(release,/node tools\/check-takemi-package\.mjs/);
  assert.doesNotMatch(release,/continue-on-error:\s*true|\|\|\s*true/);
});

test('installers are built and retained by the tested CI commit rather than the engine-version release workflow',()=>{
  assert.match(ci,/node tools\/build-theme-manager\.mjs/);
  assert.match(ci,/windows[\\/]installer[\\/]build-release\.ps1/);
  assert.match(ci,/swift test --package-path macos\/menubar-app/);
  assert.match(ci,/macos\/scripts\/build-dmg\.sh/);
  for(const name of ['TakemiDreamSkin-theme','TakemiDreamSkin-setup','TakemiDreamSkin-dmg'])assert.ok(ci.includes('name: '+name),name);
  assert.doesNotMatch(ci,/gh release (create|upload|edit|delete)|contents: write/);
  assert.doesNotMatch(ci,/ref:\s*(main|master)\s*$/m,'CI must build its event commit, not a moving branch');
});

test('every workflow action is pinned to a complete immutable commit',()=>{
  for(const [name,source] of [['release',release],['ci',ci]]) {
    const actions=[...source.matchAll(/uses:\s*([^\n]+)/g)];assert.ok(actions.length>0,name);
    for(const match of actions)assert.match(match[1],/^[\w/-]+@[a-f0-9]{40}(?:\s|$)/,name+' action must be pinned');
  }
});

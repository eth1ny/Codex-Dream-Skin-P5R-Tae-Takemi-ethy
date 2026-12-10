import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const workflow=fs.readFileSync(new URL('../../.github/workflows/ci.yml',import.meta.url),'utf8').replace(/\r\n/g,'\n');
function job(name){
  const result=workflow.match(new RegExp('^  '+name+':\\n[\\s\\S]*?(?=^  [\\w-]+:|$(?![\\s\\S]))','m'));
  assert.ok(result,'Missing CI job: '+name);return result[0];
}
function step(source,name){
  const start=source.indexOf('      - name: '+name+'\n');assert.notEqual(start,-1,'Missing step: '+name);
  const end=source.indexOf('\n      - ',start+1);return source.slice(start,end===-1?undefined:end);
}
const staticJob=job('static-checks'),windows=job('windows-tests'),macos=job('macos-tests');
const condition=source=>source.match(/^        if: (.*)$/m)?.[1];

test('every PR base runs all platform jobs with read-only repository permissions',()=>{
  const events=workflow.split(/^on:\n/m)[1].split(/^permissions:/m)[0];
  assert.match(events,/^  pull_request:\s*$/m);
  assert.doesNotMatch(events,/pull_request:\n\s+branches:/);
  assert.doesNotMatch(events,/pull_request_target/);
  assert.match(workflow,/^permissions:\n  contents: read\s*$/m);
  assert.match(workflow,/^  cancel-in-progress: true$/m);
  for(const source of [staticJob,windows,macos])assert.doesNotMatch(source,/^    if:/m);
  assert.deepEqual([...windows.matchAll(/^            executable: (.+)$/gm)].map(m=>m[1]),['powershell.exe','pwsh.exe']);
});

test('portable safety, package integrity and the explicit browser matrix remain mandatory',()=>{
  const portable=step(staticJob,'Run portable Node.js regressions');
  for(const group of ['macos','windows'])assert.ok(portable.includes('node --test '+group+'/tests/*.test.mjs'));
  assert.ok(portable.includes('node --test tools/*.test.mjs'));
  assert.match(staticJob,/tools\/sync-runtime-assets\.mjs --check/);
  assert.match(staticJob,/tools\/check-takemi-package\.mjs/);
  const browser=step(staticJob,'Check Takemi visual regression matrix');
  assert.match(browser,/playwright@1\.65\.2/);assert.match(browser,/playwright install --with-deps chromium/);
  assert.match(browser,/node tools\/takemi-browser\.mjs/);
  for(const source of [portable,browser])assert.equal(condition(source),undefined);
  assert.doesNotMatch(portable,/continue-on-error:\s*true|\|\|\s*true/);
});

test('both Windows shells keep native tests, builds and full regressions independent of an installer artifact',()=>{
  for(const command of [
    'dotnet run --configuration Release --project windows/theme-manager/Tests/DreamSkin.ThemeManager.Tests.csproj',
    'dotnet run --configuration Release --project windows/theme-manager/NativeTests/DreamSkin.ThemeManager.NativeTests.csproj',
    'node tools/build-theme-manager.mjs',
  ])assert.ok(windows.includes(command),command);
  assert.match(windows,/dotnet-version: '10\.0\.x'/);
  for(const name of ['Test native theme management','Test Windows mutex and Recycle Bin integration','Build native theme manager','Run Windows regression suite','Run Windows installer static checks'])assert.equal(condition(step(windows,name)),undefined,name);
  assert.ok(windows.indexOf('Build native theme manager')<windows.indexOf('Run Windows regression suite'));
  assert.match(windows,/-ExecutionPolicy RemoteSigned -File/);
  assert.doesNotMatch(windows,/-ExecutionPolicy Bypass|download-artifact/);
});

test('Windows installer build and upload share the PowerShell 5.1 condition and fail closed',()=>{
  const names=['Install pinned Inno Setup','Compile Windows Setup.exe','Upload Setup.exe artifact'];
  const conditions=names.map(name=>condition(step(windows,name)));
  assert.deepEqual(conditions,Array(3).fill("matrix.executable == 'powershell.exe'"));
  assert.match(step(windows,names[0]),/requiredVersion = '6\.7\.4'/);
  const build=step(windows,names[1]);assert.match(build,/Length -le 0/);assert.match(build,/throw 'Windows installer artifact is missing or empty\.'/);
  const upload=step(windows,names[2]);assert.match(upload,/if-no-files-found: error/);assert.match(upload,/retention-days: 7/);
});

test('Mac runs repository and Swift tests before producing a verified DMG and retaining it',()=>{
  for(const name of ['Run macOS regressions without installed-app checks','Build and test the native menu bar app','Compile and verify the universal DMG','Upload DMG artifact'])assert.equal(condition(step(macos,name)),undefined,name);
  assert.ok(macos.indexOf('Run macOS regressions without installed-app checks')<macos.indexOf('Compile and verify the universal DMG'));
  assert.ok(macos.indexOf('Build and test the native menu bar app')<macos.indexOf('Compile and verify the universal DMG'));
  assert.match(step(macos,'Build and test the native menu bar app'),/swift test/);
  const upload=step(macos,'Upload DMG artifact');assert.match(upload,/if-no-files-found: error/);assert.match(upload,/retention-days: 7/);
});

test('all CI actions are pinned and installer artifacts remain downstream-branded',()=>{
  for(const match of workflow.matchAll(/uses: ([^\n]+)/g))assert.match(match[1],/^[\w/-]+@[a-f0-9]{40}(?:\s|$)/);
  for(const name of ['TakemiDreamSkin-theme','TakemiDreamSkin-setup','TakemiDreamSkin-dmg'])assert.ok(workflow.includes('name: '+name));
  assert.doesNotMatch(workflow,/gh release (create|upload|edit|delete)|contents: write/);
});

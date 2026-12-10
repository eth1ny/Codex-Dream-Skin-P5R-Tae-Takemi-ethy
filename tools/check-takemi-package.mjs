import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'takemi-release.json'),'utf8'));
assert.equal(manifest.version,'1.5.26');
const version=manifest.engineVersion;
for(const platform of ['macos','windows']){
 assert.equal(fs.readFileSync(path.join(root,platform,'VERSION'),'utf8').trim(),version);
 assert.ok(fs.readFileSync(path.join(root,platform,'scripts/injector.mjs'),'utf8').includes('const SKIN_VERSION = "'+version+'";'));
}
assert.equal(JSON.parse(fs.readFileSync(path.join(root,'macos/package.json'),'utf8')).version,version);
assert.ok(fs.readFileSync(path.join(root,'macos/scripts/common-macos.sh'),'utf8').includes('SKIN_VERSION="'+version+'"'));
const base=path.join(root,'theme-package');
const hashes=JSON.parse(fs.readFileSync(path.join(base,'FILE-HASHES.json'),'utf8'));
const files=fs.readdirSync(base,{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).map(x=>path.relative(base,path.join(x.parentPath,x.name)).replaceAll('\\','/'));
assert.equal(files.length,15);
assert.deepEqual(files.filter(x=>x!=='FILE-HASHES.json').sort(),Object.keys(hashes).sort());
for(const [name,hash] of Object.entries(hashes)){
 assert.ok(!name.includes('..')&&!path.isAbsolute(name));
 assert.equal(createHash('sha256').update(fs.readFileSync(path.join(base,name))).digest('hex'),hash,name);
}
for(const name of ['renderer-inject.js','dream-skin.css']){
 const packed=fs.readFileSync(path.join(base,'compat',name),'utf8').replaceAll('\r\n','\n');
 const generated=fs.readFileSync(path.join(root,'windows/assets',name),'utf8').replaceAll('\r\n','\n');
 assert.ok(packed===generated,'ZIP payload differs from generated Windows '+name);
}
console.log('Verified: six engine versions, 15 clean-package files, all file hashes and both platform payloads.');

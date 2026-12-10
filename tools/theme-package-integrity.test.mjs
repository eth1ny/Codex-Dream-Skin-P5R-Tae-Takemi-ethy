import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';

const root=fileURLToPath(new URL('..',import.meta.url));
const pack=path.join(root,'theme-package');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
async function filesBelow(directory,prefix='') {
  const result=[];
  for(const entry of await fs.readdir(directory,{withFileTypes:true})) {
    assert.equal(entry.isSymbolicLink(),false,'Theme source must not contain links');
    const name=prefix+entry.name;
    if(entry.isDirectory())result.push(...await filesBelow(path.join(directory,entry.name),name+'/'));
    else {assert.ok(entry.isFile());result.push(name);}
  }
  return result;
}

test('clean theme-package keeps the reviewed archive bytes and current compatibility resources',async()=>{
  const manifest=JSON.parse(await fs.readFile(path.join(pack,'FILE-HASHES.json'),'utf8'));
  assert.equal(Object.keys(manifest).length,14);
  assert.deepEqual((await filesBelow(pack)).sort(),[...Object.keys(manifest),'FILE-HASHES.json'].sort());
  for(const [name,expected] of Object.entries(manifest)) {
    assert.ok(!path.isAbsolute(name)&&!name.split('/').includes('..'));
    assert.match(expected,/^[a-f0-9]{64}$/);
    assert.equal(hash(await fs.readFile(path.join(pack,name))),expected,name+' differs from reviewed ZIP');
  }
  // Git normalizes canonical engine text; the ZIP contract preserves its bytes.
  const lf=text=>text.replace(/\r\n/g,'\n');
  for(const name of ['renderer-inject.js','dream-skin.css']) {
    assert.equal(lf(await fs.readFile(path.join(pack,'compat',name),'utf8')),
      lf(await fs.readFile(path.join(root,'windows/assets',name),'utf8')),name+' is stale');
  }
  for(const name of ['Install-Theme.command','Restore-Compatibility.command']) {
    const source=await fs.readFile(path.join(pack,'Mac',name),'utf8');
    assert.ok(source.startsWith('#!/bin/bash\n'));
    assert.equal(source.includes('\r'),false,'Mac launchers require LF');
  }
});

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {assertPlainPath, contained, defaults, readBounded} from '../src/paths.mjs';
import {installTheme, validateTheme} from '../src/theme-store.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const files=['renderer-inject.js','dream-skin.css'];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function installCompatible(options=defaults()) {
 const {engineRoot,stateRoot}=options;
 const version=readBounded(path.join(engineRoot,'VERSION'),100).toString().trim();
 if(version!=='1.5.26')throw new Error('Full visual compatibility requires Dream Skin 1.5.26. Wait for a matching compatibility package on other versions. No engine files changed.');
 await validateTheme(engineRoot);
 const base=contained(stateRoot,path.join(stateRoot,'takemi-compat-backups'));
 fs.mkdirSync(base,{recursive:true});
 const lock=contained(base,path.join(base,'install.lock'));
 const fd=fs.openSync(lock,'wx');
 const token=crypto.randomUUID(),backup=contained(base,path.join(base,token));
 const originals=new Map(),replacements=new Map(),staged=[];
 try {
  for(const name of files){
   const target=contained(engineRoot,path.join(engineRoot,'assets',name));
   originals.set(name,readBounded(target,1024*1024));
   replacements.set(name,readBounded(path.join(root,'compat',name),1024*1024));
  }
  if(!originals.get(files[0]).toString().includes('__DREAM_SKIN_THEME_JSON__'))throw new Error('Unexpected renderer template. No engine files changed.');
  if(files.every(name=>hash(originals.get(name))===hash(replacements.get(name)))) {await installTheme(options);return {saved:true,alreadyCompatible:true,activeThemeChanged:false};}
  fs.mkdirSync(backup);
  const manifest={schemaVersion:1,engineVersion:version,files:{}};
  for(const name of files){fs.writeFileSync(path.join(backup,name),originals.get(name),{flag:'wx'});manifest.files[name]={before:hash(originals.get(name)),after:hash(replacements.get(name))};}
  fs.writeFileSync(path.join(backup,'manifest.json'),JSON.stringify(manifest,null,2));
  await installTheme(options);
  const changed=[];
  try {
   for(const name of files){
    const target=contained(engineRoot,path.join(engineRoot,'assets',name));
    if(hash(readBounded(target,1024*1024))!==hash(originals.get(name)))throw new Error('Engine changed during installation; retry after closing its manager.');
    const temp=contained(engineRoot,target+'.takemi-'+token);staged.push(temp);
    fs.writeFileSync(temp,replacements.get(name),{flag:'wx'});fs.renameSync(temp,target);changed.push(name);
   }
  } catch(error){for(const name of changed.reverse())fs.writeFileSync(path.join(engineRoot,'assets',name),originals.get(name));throw error;}
  fs.writeFileSync(path.join(base,'latest'),token);
  return {saved:true,engineVersion:version,backupCreated:true,activeThemeChanged:false,next:'Choose P5R · Tae Takemi · v3 in the original manager, then click Apply. No restart was performed.'};
 } finally {for(const temp of staged)if(fs.existsSync(temp))fs.unlinkSync(temp);fs.closeSync(fd);fs.unlinkSync(lock);}
}
export function restoreCompatible({engineRoot,stateRoot}=defaults()) {
 const base=contained(stateRoot,path.join(stateRoot,'takemi-compat-backups'));
 const token=readBounded(path.join(base,'latest'),100).toString();
 if(!/^[0-9a-f-]{36}$/.test(token))throw new Error('Invalid backup identity.');
 const backup=contained(base,path.join(base,token));
 const manifest=JSON.parse(readBounded(path.join(backup,'manifest.json')).toString());
 if(manifest.schemaVersion!==1||manifest.engineVersion!=='1.5.26')throw new Error('Unexpected backup manifest.');
 const bytes=new Map();
 for(const name of files){
  const current=readBounded(contained(engineRoot,path.join(engineRoot,'assets',name)),1024*1024);
  const original=readBounded(path.join(backup,name),1024*1024);
  if(hash(current)!==manifest.files?.[name]?.after||hash(original)!==manifest.files?.[name]?.before)throw new Error('Files changed since the compatibility install; preserved without overwriting.');
  bytes.set(name,original);
 }
 for(const [name,original] of bytes)fs.writeFileSync(path.join(engineRoot,'assets',name),original);
 return {restored:true,themeRetained:true};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const options=defaults(),args=process.argv.slice(2);let restore=false;
 while(args.length){const arg=args.shift();if(arg==='--restore')restore=true;else if(['--engine-root','--state-root'].includes(arg)){const value=args.shift();if(!value)throw new Error('Missing path');options[arg==='--engine-root'?'engineRoot':'stateRoot']=assertPlainPath(value);}else throw new Error('Unknown option');}
 try{console.log(JSON.stringify(restore?restoreCompatible(options):await installCompatible(options),null,2));}catch(error){console.error(error.message);process.exitCode=1;}
}

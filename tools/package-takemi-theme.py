import argparse, hashlib, json, stat, zipfile
from pathlib import Path
root=Path(__file__).resolve().parent.parent
p=argparse.ArgumentParser();p.add_argument('--output',required=True);args=p.parse_args()
out=Path(args.output).resolve();out.mkdir(parents=True,exist_ok=True)
base=root/'theme-package';target=out/'TakemiDreamSkin-v3.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as archive:
 for file in sorted(base.rglob('*'),key=lambda file:file.relative_to(base).as_posix()):
  if not file.is_file(): continue
  rel=file.relative_to(base).as_posix()
  item=zipfile.ZipInfo('TakemiDreamSkin-v3/'+rel)
  item.create_system=3;item.external_attr=(stat.S_IFREG|(0o755 if rel.endswith('.command') else 0o644))<<16
  item.compress_type=zipfile.ZIP_DEFLATED
  archive.writestr(item,file.read_bytes())
with zipfile.ZipFile(target) as archive:
 assert archive.testzip() is None
 assert len(archive.infolist())==15
print(json.dumps({'name':target.name,'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()}))

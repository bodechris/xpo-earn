import os, pathlib, json, gzip, tempfile, datetime
os.umask(0o077)
source=pathlib.Path("/var/lib/xpo-earn")
dest=pathlib.Path("/var/backups/xpo-earn")
dest.mkdir(mode=0o700,parents=True,exist_ok=True)
now=datetime.datetime.now(datetime.timezone.utc)
snapshot={}
for name in ("applications.jsonl","applications.jsonl.admin.jsonl","applications.jsonl.mail.jsonl"):
 p=source/name
 if not p.exists(): continue
 raw=p.read_bytes()
 # Ignore a partially appended last record; preserve every complete record.
 if raw and not raw.endswith(b"\n"): raw=raw[:raw.rfind(b"\n")+1]
 for line in raw.splitlines(): json.loads(line)
 snapshot[name]=raw.decode("utf-8")
if "applications.jsonl" not in snapshot: raise RuntimeError("Application file missing")
fd,tmp=tempfile.mkstemp(dir=dest,prefix=".snapshot-")
try:
 with os.fdopen(fd,"wb") as f:
  with gzip.GzipFile(fileobj=f,mode="wb") as z: z.write(json.dumps(snapshot).encode())
 os.replace(tmp,dest/("earn-"+now.strftime("%Y%m%dT%H%M%SZ")+".json.gz"))
except:
 if os.path.exists(tmp): os.unlink(tmp)
 raise
for p in dest.glob("earn-*.json.gz"):
 if p.stat().st_mtime < now.timestamp()-30*86400: p.unlink()
print("Backup completed")

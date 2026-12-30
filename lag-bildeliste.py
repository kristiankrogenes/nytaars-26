#!/usr/bin/env python3
"""
Kjør dette etter at du har lagt til eller fjernet bilder i bilder/:

    python3 lag-bildeliste.py

Det gjør to ting:
  1. Lager lettere kopier (maks 1800 px) i bilder-web/, så presentasjonen går raskt.
  2. Skriver bilder.js med lista over bilder per mappe, som presentasjonen leser.

Hver undermappe i bilder/ blir en kategori (f.eks. bilder/gaustablikk/).
Bildene vises i alfabetisk rekkefølge på filnavn. Første bilde blir hovedbildet.
Vil du velge hovedbilde selv: ha med ordet «forside» i filnavnet (f.eks. forside.jpg).
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "bilder"
OUT = ROOT / "bilder-web"
EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic"}

manifest = {}
for folder in sorted(p for p in SRC.iterdir() if p.is_dir()):
    files = sorted((f for f in folder.iterdir() if f.suffix.lower() in EXT and not f.name.startswith(".")),
                   key=lambda f: ("forside" not in f.name.lower(), f.name.lower()))
    if not files:
        continue
    out_dir = OUT / folder.name
    out_dir.mkdir(parents=True, exist_ok=True)
    paths = []
    for f in files:
        target = out_dir / (f.stem + ".jpg")
        if not target.exists() or target.stat().st_mtime < f.stat().st_mtime:
            subprocess.run(
                ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "82", "-Z", "1800", str(f), "--out", str(target)],
                check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            )
        paths.append(target.relative_to(ROOT).as_posix())
    manifest[folder.name] = paths
    print(f"{folder.name:20} {len(paths):3} bilder")

(ROOT / "bilder.js").write_text(
    "// Generert av lag-bildeliste.py – ikke rediger for hånd.\nwindow.BILDER = "
    + json.dumps(manifest, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)
print("\nSkrev bilder.js")

#!/usr/bin/env python3
"""
Importa las fotos y videos descargados del Instagram de MECO al proyecto.

Uso:
    python3 scripts/import_media.py CARPETA_CON_ARCHIVOS

Espera archivos con el nombre que usa la recopilación:
    meco_<código>_<n>.webp | .jpg | .mp4
    (por ejemplo meco_DcwGyGeoMxu_3.webp o meco_DcTnQ1HguSJ_1.mp4)

Para cada recurso listado en data/meco-content.json:
  - guarda el original en public/assets/meco/instagram/
  - fotos: genera WebP optimizado (máx. 1600 px) y miniatura (máx. 640 px)
  - reels: copia el MP4 optimizado para web (faststart; recomprime si pesa
    más de 8 MB) y crea póster y miniatura WebP desde la portada
  - marca el recurso como available: true

Requisitos: Python 3 con Pillow; ffmpeg para recomprimir videos (opcional).
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "meco-content.json"
MAX_FULL, MAX_THUMB = 1600, 640
VIDEO_LIMIT = 8 * 1024 * 1024


def save_webp(src: Path, dest: Path, max_side: int, quality: int) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = im.convert("RGB")
        im.thumbnail((max_side, max_side), Image.LANCZOS)
        im.save(dest, "WEBP", quality=quality, method=6)


def find(folder: Path, stem: str, exts):
    for ext in exts:
        p = folder / f"{stem}{ext}"
        if p.exists():
            return p
    return None


def has_ffmpeg() -> bool:
    return shutil.which("ffmpeg") is not None


def optimize_video(src: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if not has_ffmpeg():
        shutil.copyfile(src, dest)
        return
    args = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(src)]
    if src.stat().st_size > VIDEO_LIMIT:
        args += ["-vf", "scale='min(720,iw)':-2", "-c:v", "libx264", "-crf", "27", "-preset", "slow",
                 "-c:a", "aac", "-b:a", "96k"]
    else:
        args += ["-c", "copy"]
    args += ["-movflags", "+faststart", str(dest)]
    subprocess.run(args, check=True)


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 1
    folder = Path(sys.argv[1]).expanduser().resolve()
    data = json.loads(DATA.read_text(encoding="utf-8"))
    imported, missing = 0, []

    for item in data["items"]:
        ok = True
        for i, m in enumerate(item["media"], start=1):
            stem = f"meco_{item['id']}_{i}"
            if m["type"] == "video":
                vid = find(folder, stem, [".mp4"])
                cover = find(folder, stem, [".webp", ".jpg", ".jpeg", ".png"])
                if not vid:
                    ok = False
                    missing.append(f"{stem}.mp4")
                    continue
                orig = ROOT / m["original"]
                orig.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(vid, orig)
                optimize_video(vid, ROOT / m["file"])
                if cover:
                    save_webp(cover, ROOT / m["poster"], 1080, 80)
                    save_webp(cover, ROOT / m["thumb"], MAX_THUMB, 72)
                else:
                    missing.append(f"{stem}.webp (portada del video)")
            else:
                img = find(folder, stem, [".webp", ".jpg", ".jpeg", ".png"])
                if not img:
                    ok = False
                    missing.append(f"{stem}.webp")
                    continue
                orig = (ROOT / m["original"]).with_suffix(img.suffix)
                orig.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(img, orig)
                m["original"] = str(orig.relative_to(ROOT)).replace("\\", "/")
                save_webp(img, ROOT / m["file"], MAX_FULL, 82)
                save_webp(img, ROOT / m["thumb"], MAX_THUMB, 72)
                with Image.open(img) as im:
                    m["width"], m["height"] = im.size
        item["available"] = ok
        imported += ok

    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Publicaciones listas: {imported} de {len(data['items'])}")
    if missing:
        print("Faltan:\n  " + "\n  ".join(missing))
    return 0


if __name__ == "__main__":
    sys.exit(main())

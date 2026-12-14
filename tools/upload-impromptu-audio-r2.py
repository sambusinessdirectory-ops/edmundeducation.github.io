#!/usr/bin/env python3
"""Validate and upload HKPF Impromptu Kokoro passage MP3s to Cloudflare R2."""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import subprocess
from pathlib import Path


PREFIX = "assets/speaking-system/audio/edmund-neural/part3/impromptu-hkpf/v1/"
CACHE_CONTROL = "public, max-age=31536000, immutable"


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def write_json(path: Path, value: dict[str, str]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    temporary.replace(path)


def upload_one(wrangler: Path, bucket: str, key: str, source: Path) -> None:
    result = subprocess.run(
        [
            str(wrangler),
            "r2",
            "object",
            "put",
            f"{bucket}/{key}",
            "--file",
            str(source),
            "--content-type",
            "audio/mpeg",
            "--cache-control",
            CACHE_CONTROL,
            "--remote",
            "--force",
        ],
        text=True,
        capture_output=True,
        check=False,
    )
    if result.returncode:
        raise RuntimeError((result.stderr or result.stdout).strip())


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("checkpoints", nargs="+", type=Path)
    parser.add_argument("--audio-root", type=Path, required=True)
    parser.add_argument("--wrangler", type=Path, required=True)
    parser.add_argument("--bucket", default="edmund-assets")
    parser.add_argument("--upload-checkpoint", type=Path, required=True)
    parser.add_argument("--jobs", type=int, default=4)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--expected-count", type=int, default=333)
    args = parser.parse_args()

    generated: dict[str, dict[str, object]] = {}
    for path in args.checkpoints:
        generated.update(json.loads(path.read_text(encoding="utf-8")))
    if len(generated) != args.expected_count:
        raise SystemExit(f"expected {args.expected_count} generated clips, found {len(generated)}")

    validated: list[tuple[str, Path, str]] = []
    for question, entry in sorted(generated.items()):
        public_path = str(entry["path"])
        if not public_path.startswith(PREFIX) or ".." in Path(public_path).parts:
            raise SystemExit(f"{question}: unsafe public path")
        relative = public_path.removeprefix(PREFIX)
        local = args.audio_root / relative
        if not local.is_file() or local.stat().st_size != int(entry["bytes"]):
            raise SystemExit(f"{question}: local MP3 missing or size mismatch")
        digest = sha256_file(local)
        if digest != entry["sha256"]:
            raise SystemExit(f"{question}: local MP3 hash mismatch")
        validated.append((public_path, local, digest))

    total = sum(path.stat().st_size for _, path, _ in validated)
    print(f"Validated {len(validated)} Impromptu MP3s ({total / 1024 / 1024:.1f} MiB).", flush=True)
    if args.check:
        return

    uploaded: dict[str, str] = {}
    if args.upload_checkpoint.is_file():
        uploaded = json.loads(args.upload_checkpoint.read_text(encoding="utf-8"))
    pending = [item for item in validated if uploaded.get(item[0]) != item[2]]
    print(f"Uploading {len(pending)} object(s).", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = {
            pool.submit(upload_one, args.wrangler, args.bucket, key, path): (key, digest)
            for key, path, digest in pending
        }
        completed = 0
        for future in concurrent.futures.as_completed(futures):
            key, digest = futures[future]
            future.result()
            uploaded[key] = digest
            write_json(args.upload_checkpoint, uploaded)
            completed += 1
            if completed % 10 == 0 or completed == len(pending):
                print(f"Uploaded {completed}/{len(pending)}.", flush=True)


if __name__ == "__main__":
    main()

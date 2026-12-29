"""Build immutable audio packs from the selected edition's exact approved scripts."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import os
import tempfile

PROFILE = dict(lang="en-gb", speed=0.88, voice="bf_isabella")
PREFIX = "assets/proverb-system/kokoro/v1/"


def sha(body):
    return hashlib.sha256(body).hexdigest()


def store(path, body, check):
    if not check:
        path.parent.mkdir(parents=True, exist_ok=True)
        if not path.exists() or path.read_bytes() != body:
            with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as out:
                out.write(body)
            os.replace(out.name, path)
    if not path.exists() or sha(path.read_bytes()) != sha(body):
        raise ValueError(f"Pack or manifest mismatch at {path}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--media", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--combine", action="store_true", help="Combine shards into a single immutable object for a small release")
    parser.add_argument("sources", type=Path, nargs="+")
    args = parser.parse_args()
    buckets, lessons = {}, {}
    for src in args.sources:
        lesson = json.loads(src.read_text())
        lid = lesson["id"]
        if lid in lessons or not re.fullmatch("proverb-[0-9]{2,4}", lid) or src.stem != lid:
            raise ValueError(lid)
        folder = args.media / lid
        manifest = json.loads((folder / "audio.json").read_text())
        if manifest["profile"] != PROFILE or manifest["lessonId"] != lid or manifest["engine"] != "Kokoro v1.0":
            raise ValueError("Wrong voice or manifest for " + lid)
        scripts = {"model": lesson["guide"]["model"]["en"], "readAloud": lesson["guide"]["readAloud"]["en"]}
        scripts.update((item["id"], item["promptEn"]) for item in lesson["items"])
        if len(scripts) != (62 if int(lid[8:]) <= 3 else 32) or set(scripts) != set(manifest["clips"]):
            raise ValueError("Clip list does not cover " + lid)
        lessons[lid] = {}
        if any(manifest["clips"][key]["text"] != text for key,text in scripts.items()):
            for prior in sorted((folder / "previous").glob("*.json")):
                data = prior.read_bytes()
                if sha(data) != prior.stem:
                    raise ValueError("Historical manifest changed")
                option = json.loads(data)
                if (option["profile"] == PROFILE and option["engine"] == "Kokoro v1.0" and
                    option["lessonId"] == lid and set(option["clips"]) == set(scripts) and
                    all(option["clips"][key]["text"] == text for key,text in scripts.items())):
                    manifest = option
                    break
        for key, text in scripts.items():
            name = sha(json.dumps([1, PROFILE, text], sort_keys=True, ensure_ascii=False).encode())[:24]
            meta = manifest["clips"][key]
            if meta["text"] != text or meta["file"] != name+".mp3":
                raise ValueError("Outdated recording " + lid + "/" + key)
            path = folder / meta["file"]
            if path.stat().st_size != meta["bytes"] or meta["bytes"] <= 1000 or meta["rms"] <= 0.002:
                raise ValueError("Invalid audio " + str(path))
            shard = buckets.setdefault(name[:2], {})
            if name in shard:
                previous = shard[name]
                if previous[1:] != (text, meta["sha256"]) or sha(path.read_bytes()) != meta["sha256"]:
                    raise ValueError("Conflicting clip " + name)
            shard[name] = path, text, meta["sha256"]
            lessons[lid][key] = name

    packs, entries = {}, {}
    combined = bytearray()
    for shard, clips in sorted(buckets.items()):
        buf = bytearray()
        entries[shard] = {}
        for name, (path, text, digest) in sorted(clips.items()):
            data = path.read_bytes()
            if sha(data) != digest or not (data.startswith(b"ID3") or data[:1] == b"\xff"):
                raise ValueError("Bad MP3 " + str(path))
            entries[shard][name[2:]] = [len(buf), len(data)]
            buf += data
        if args.combine:
            for off in entries[shard].values():
                off[0] += len(combined)
            combined += buf
            continue
        digest = sha(buf)
        filename = f"{shard}-{digest[:24]}.bin"
        store(args.out / "packs" / filename, buf, args.check)
        packs[shard] = {"key": PREFIX+"packs/"+filename, "sha256": digest, "size": len(buf)}

    if args.combine:
        if len(combined) > 80 * 1024**2:
            raise ValueError("Use separate packs for a large campaign")
        digest = sha(combined)
        filename = f"batch-{digest[:32]}.bin"
        store(args.out / "packs" / filename, combined, args.check)
        for shard in entries:
            packs[shard] = {"key": PREFIX+"packs/"+filename, "sha256": digest, "size": len(combined)}
    summary = dict(entryCount=sum(map(len, entries.values())), clipCount=sum(map(len, lessons.values())),
                   lessonCount=len(lessons), packCount=len({p["key"] for p in packs.values()}), totalBytes=sum({p["key"]:p["size"] for p in packs.values()}.values()),
                   r2UploadComplete=False)
    index = dict(meta=summary, audioPathPrefix=PREFIX, packs=packs, entries=entries)
    for file, data in [("proverb-pack-index.json", index), ("lesson-clips.json", lessons)]:
        store(args.out / file, (json.dumps(data, sort_keys=True, separators=(",", ":"))+"\n").encode(), args.check)
    print("Verified" if args.check else "Built", summary)


if __name__ == "__main__":
    main()

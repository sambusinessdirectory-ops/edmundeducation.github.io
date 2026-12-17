"""Publish the exact original character GLBs and compatible wearable assets.

Run with Python, NumPy, SciPy and Pillow. The first argument is the SSD's Shared Character
Animations/Wardrobe directory. The second is a staging directory outside the website.
"""
import argparse
import concurrent.futures
import gzip
import hashlib
import io
import json
from pathlib import Path
import os
import struct
import sys
import numpy as np
from PIL import Image

FILENAMES = {
    "scarf": "Knitted-Scarf", "bow": "Velvet-Bow-Tie",
    "edmund": "Knit-Sweaters", "cowboy": "Cowboy-Hat", "wizard": "Wizard-Hat", "cape": "Wizard-Cape"
}

def pack(source):
    data = source.read_bytes()
    assert data[:4] == b"glTF" and len(data) == struct.unpack_from("<I", data, 8)[0]
    size = struct.unpack_from("<I", data, 12)[0]
    doc = json.loads(data[20:20 + size])
    binary = memoryview(data)[28 + size:]
    views = doc["bufferViews"]
    chunks = [binary[v.get("byteOffset", 0):v.get("byteOffset", 0) + v["byteLength"]] for v in views]

    def append_view(raw, **fields):
        views.append({"buffer": 0, "byteLength": len(raw), **fields})
        chunks.append(raw)
        return len(views) - 1

    def extension(name):
        for key in ("extensionsUsed", "extensionsRequired"):
            if name not in doc.setdefault(key, []):
                doc[key].append(name)

    # 16-bit displacement steps are ~0.03 mm in these metre-scale characters.
    # Only dense float morphs need conversion; the tailored garments are already quantized.
    shapes = {i for mesh in doc["meshes"] for p in mesh["primitives"]
              for target in p.get("targets", []) for i in target.values()}
    for i in shapes:
        a = doc["accessors"][i]
        if a["type"] != "VEC3" or a["componentType"] != 5126 or "sparse" in a or "bufferView" not in a:
            continue
        view = a["bufferView"]
        values = np.ndarray((a["count"], 3), dtype="<f4", buffer=chunks[view],
                            offset=a.get("byteOffset", 0), strides=(views[view].get("byteStride", 12), 4))
        if np.max(np.abs(values)) > 1:
            continue
        q = np.rint(values * 32767).astype("<i2")
        nonzero = np.flatnonzero(np.any(q, axis=1))
        acc = {"type": "VEC3", "componentType": 5122, "normalized": True, "count": len(q),
               "min": q.min(axis=0).tolist(), "max": q.max(axis=0).tolist()}
        if 0 < len(nonzero) < len(q) * .7:
            short = len(q) <= 65536
            indices = nonzero.astype("<u2" if short else "<u4")
            acc["sparse"] = {"count": len(indices),
                "indices": {"bufferView": append_view(indices.tobytes()), "componentType": 5123 if short else 5125},
                "values": {"bufferView": append_view(q[nonzero].tobytes())}}
        elif len(nonzero):
            padded = np.zeros((len(q), 4), dtype="<i2")
            padded[:, :3] = q
            acc["bufferView"] = append_view(padded.tobytes(), target=34962, byteStride=8)
        doc["accessors"][i] = acc
        extension("KHR_mesh_quantization")

    for i, image in enumerate(doc.get("images", [])):
        view = image["bufferView"]
        if image["mimeType"] != "image/png":
            continue
        encoded = io.BytesIO()
        with Image.open(io.BytesIO(chunks[view])) as im:
            im.save(encoded, format="WEBP", lossless=True, method=2, exact=True)
        raw = encoded.getvalue()
        if len(raw) >= len(chunks[view]) * .95:
            continue
        image.update(mimeType="image/webp", bufferView=append_view(raw))
        for tex in doc.get("textures", []):
            if tex.get("source") == i:
                tex.setdefault("extensions", {})["EXT_texture_webp"] = {"source": tex.pop("source")}
        extension("EXT_texture_webp")

    refs = []
    for a in doc["accessors"]:
        if "bufferView" in a:
            refs.append(a)
        if "sparse" in a:
            refs.extend([a["sparse"]["indices"], a["sparse"]["values"]])
    refs.extend(doc.get("images", []))
    used = sorted({ref["bufferView"] for ref in refs})
    remap = {old: new for new, old in enumerate(used)}
    for ref in refs:
        ref["bufferView"] = remap[ref["bufferView"]]
    output = bytearray()
    for old in used:
        output.extend(bytes(-len(output) % 4))
        views[old]["byteOffset"] = len(output)
        output.extend(chunks[old])
    output.extend(bytes(-len(output) % 4))
    doc["bufferViews"] = [views[i] for i in used]
    doc["buffers"] = [{"byteLength": len(output)}]
    payload = json.dumps(doc, separators=(",", ":"), ensure_ascii=False).encode()
    payload += b" " * (-len(payload) % 4)
    return (struct.pack("<4sIII4s", b"glTF", 2, 28 + len(payload) + len(output), len(payload), b"JSON")
            + payload + struct.pack("<I4s", len(output), b"BIN\0") + output)

def content_file(raw, staging):
    digest = hashlib.sha256(raw).hexdigest()
    (staging / (digest + ".glb.gz")).write_bytes(gzip.compress(raw, compresslevel=6, mtime=0))
    return digest


def attachment(wardrobe, staging, model, original, destination):
    from motion_data import Rig
    from native_binding import NativeFit
    from native_motion import Attachment
    from native_clothing import Clothing
    who, stance = model.split("-")
    source = wardrobe.parent.parent / original["source"]
    if hashlib.sha256(source.read_bytes()).hexdigest() != original["sha256"]:
        raise ValueError(f"Original model hash mismatch for {model}")
    folder = wardrobe / stance / who
    rig = Rig(folder / (model + "-Wardrobe-Base.glb"))
    fit = NativeFit(who, stance, source, rig)
    binding = Attachment(fit, original["sha256"])
    binding.surfaces()
    binding.effects()
    binding.actions(source)
    clothes = Clothing(binding)
    for part, suffix in FILENAMES.items():
        clothes.garment(part, folder / "Wearables" / (model + "-" + suffix + ".glb"))
    binding.w.save(destination)
    return content_file(destination.read_bytes(), staging)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("wardrobe", type=Path)
    ap.add_argument("staging", type=Path)
    ap.add_argument("--manifest", type=Path, required=True)
    args = ap.parse_args()
    wardrobe = args.wardrobe.resolve()
    staging = args.staging.resolve()
    staging.mkdir(parents=True, exist_ok=True)
    intermediates = staging / "bindings"
    intermediates.mkdir(exist_ok=True)
    os.environ.setdefault("WARDROBE_WORK", str(intermediates))
    sys.path.insert(0, str(wardrobe / "Tools"))
    import contact
    # Compile and load the shared surface-query library before parallel builds.
    contact.LIB = contact.library()
    originals = json.loads(Path(__file__).with_name("originals.json").read_text())

    def build(model):
        original = originals[model]
        who, stance = model.split("-")
        raw = (wardrobe.parent.parent / original["source"]).read_bytes()
        if hashlib.sha256(raw).hexdigest() != original["sha256"]:
            raise ValueError(f"Original model hash mismatch for {model}")
        body = content_file(raw, staging)
        act = attachment(wardrobe, staging, model, original, intermediates / (model + ".glb"))
        parts = {"body": body, "camera": original["camera"], "rig": act}
        for part, suffix in FILENAMES.items():
            source = wardrobe / stance / who / "Wearables" / (model + "-" + suffix + ".glb")
            parts[part] = content_file(pack(source), staging)
        print(model, body, act, flush=True)
        return model, parts

    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        models = dict(pool.map(build, originals))
    args.manifest.write_text("// Original GLBs, separate motion bindings and fitted clothing.\n"
                             + "export const models = " + json.dumps(models, indent=2) + ";\n")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Render HKPF Impromptu Single Word passages with the approved young British male voice."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path

import soundfile as sf
import onnxruntime as ort
from kokoro_onnx import Kokoro


VOICE = "bm_fable"
LANGUAGE = "en-gb"
SPEED = 0.98
SAMPLE_RATE = 24000
PUBLIC_PREFIX = "assets/speaking-system/audio/edmund-neural/part3/impromptu-hkpf/v1/"
SCRIPTS_RE = re.compile(
    r"window\.EDMUND_SPEAKING_IMPROMPTU_HKPF_SCRIPTS = Object\.freeze\((\{.*\})\);",
    re.S,
)


def load_scripts(path: Path) -> dict[str, str]:
    match = SCRIPTS_RE.search(path.read_text(encoding="utf-8"))
    if not match:
        raise ValueError(f"{path}: script catalog not found")
    value = json.loads(match.group(1))
    if not isinstance(value, dict) or not value:
        raise ValueError("script catalog is empty")
    return value


def source_digest(question: str, passage: str) -> str:
    payload = json.dumps(
        {
            "question": question,
            "passage": passage,
            "voice": VOICE,
            "language": LANGUAGE,
            "speed": SPEED,
            "chunkStrategy": "kokoro-phoneme-510-v1",
        },
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    )
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def file_sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def valid_audio(path: Path) -> tuple[bool, float]:
    if not path.is_file() or path.stat().st_size < 100_000:
        return False, 0.0
    try:
        info = sf.info(path)
    except Exception:
        return False, 0.0
    duration = float(info.frames) / float(info.samplerate or 1)
    return info.channels == 1 and info.samplerate == SAMPLE_RATE and duration > 55.0, duration


def write_checkpoint(path: Path, value: dict[str, object]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--scripts", type=Path, required=True)
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--voices", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--checkpoint", type=Path, required=True)
    parser.add_argument("--shard-index", type=int, default=0)
    parser.add_argument("--shard-count", type=int, default=1)
    parser.add_argument("--provider", choices=("cpu", "coreml"), default="cpu")
    parser.add_argument("--cpu-threads", type=int, default=8)
    parser.add_argument("--limit", type=int)
    args = parser.parse_args()

    scripts = load_scripts(args.scripts)
    selected = [
        (question, passage)
        for index, (question, passage) in enumerate(scripts.items())
        if index % args.shard_count == args.shard_index
    ]
    if args.limit is not None:
        selected = selected[: args.limit]
    args.output.mkdir(parents=True, exist_ok=True)

    if args.provider == "coreml":
        session = ort.InferenceSession(
            str(args.model),
            providers=[
                (
                    "CoreMLExecutionProvider",
                    {"ModelFormat": "NeuralNetwork", "MLComputeUnits": "CPUAndGPU"},
                ),
                "CPUExecutionProvider",
            ],
        )
    else:
        options = ort.SessionOptions()
        options.intra_op_num_threads = args.cpu_threads
        options.inter_op_num_threads = 1
        options.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
        session = ort.InferenceSession(
            str(args.model), sess_options=options, providers=["CPUExecutionProvider"]
        )
    kokoro = Kokoro.from_session(session, str(args.voices))
    checkpoint: dict[str, object] = {}
    if args.checkpoint.is_file():
        checkpoint = json.loads(args.checkpoint.read_text(encoding="utf-8"))

    for number, (question, passage) in enumerate(selected, start=1):
        digest = source_digest(question, passage)
        relative = f"{digest[:2]}/{question.lower().replace(' ', '-')}-{digest[:24]}.mp3"
        output = args.output / relative
        output.parent.mkdir(parents=True, exist_ok=True)
        valid, duration = valid_audio(output)
        if not valid:
            # Kokoro's own 510-phoneme batching preserves the full passage while
            # retaining its natural sentence punctuation and avoiding hundreds
            # of separate inference calls.
            audio, rate = kokoro.create(
                passage, voice=VOICE, lang=LANGUAGE, speed=SPEED
            )
            if rate != SAMPLE_RATE or not len(audio):
                raise RuntimeError(f"{question}: invalid Kokoro output")
            sf.write(
                output,
                audio,
                SAMPLE_RATE,
                format="MP3",
                subtype="MPEG_LAYER_III",
                compression_level=0.55,
                bitrate_mode="VARIABLE",
            )
            valid, duration = valid_audio(output)
            if not valid:
                raise RuntimeError(f"{question}: encoded audio failed validation")

        checkpoint[question] = {
            "path": PUBLIC_PREFIX + relative,
            "duration": round(duration, 3),
            "bytes": output.stat().st_size,
            "sha256": file_sha256(output),
            "sourceSha256": digest,
        }
        write_checkpoint(args.checkpoint, checkpoint)
        print(
            f"shard {args.shard_index + 1}/{args.shard_count} {number}/{len(selected)} "
            f"{question} ({duration:.1f}s)",
            flush=True,
        )


if __name__ == "__main__":
    main()


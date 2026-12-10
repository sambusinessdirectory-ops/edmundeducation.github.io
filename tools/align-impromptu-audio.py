#!/usr/bin/env python3
"""Create audio-derived word timings for the HKPF Impromptu passages."""

from __future__ import annotations

import argparse
import difflib
import json
import re
import time
from pathlib import Path

from faster_whisper import WhisperModel


SCRIPTS_RE = re.compile(
    r"window\.EDMUND_SPEAKING_IMPROMPTU_HKPF_SCRIPTS = Object\.freeze\((\{.*\})\);",
    re.S,
)
AUDIO_RE = re.compile(
    r"window\.EDMUND_SPEAKING_IMPROMPTU_HKPF_AUDIO = Object\.freeze\((\{.*?\})\);",
    re.S,
)
WORD_RE = re.compile(r"[A-Za-z0-9]+(?:[’'][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*")
PUBLIC_PREFIX = "assets/speaking-system/audio/edmund-neural/part3/impromptu-hkpf/v1/"


def load_object(path: Path, pattern: re.Pattern[str]) -> dict[str, object]:
    match = pattern.search(path.read_text(encoding="utf-8"))
    if not match:
        raise ValueError(f"{path}: expected browser object not found")
    return json.loads(match.group(1))


def normalized(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.lower())


def align_words(passage: str, recognized: list[tuple[str, float, float]]) -> tuple[list[list[object]], float]:
    visible = WORD_RE.findall(passage)
    expected_tokens = [normalized(token) for token in visible]
    recognized = [(normalized(token), start, end) for token, start, end in recognized if normalized(token)]
    expected_text = "".join(expected_tokens)
    recognized_text = "".join(token for token, _, _ in recognized)
    recognized_char_times: list[tuple[float, float]] = []
    for token, start, end in recognized:
        duration = max(0.01, end - start)
        recognized_char_times.extend(
            (start + duration * index / len(token), start + duration * (index + 1) / len(token))
            for index in range(len(token))
        )
    matcher = difflib.SequenceMatcher(None, expected_text, recognized_text, autojunk=False)
    char_map: dict[int, int] = {}
    for expected_start, recognized_start, size in matcher.get_matching_blocks():
        for offset in range(size):
            char_map[expected_start + offset] = recognized_start + offset
    coverage = len(char_map) / max(1, len(expected_text))
    if coverage < 0.82:
        raise ValueError(f"alignment coverage {coverage:.1%} is below 82%")

    raw: list[tuple[float, float] | None] = []
    cursor = 0
    for token in expected_tokens:
        mapped = [char_map[index] for index in range(cursor, cursor + len(token)) if index in char_map]
        raw.append((recognized_char_times[min(mapped)][0], recognized_char_times[max(mapped)][1]) if mapped else None)
        cursor += len(token)

    recording_end = recognized[-1][2] if recognized else 0.0
    for index, value in enumerate(raw):
        if value is not None:
            continue
        block_start = index
        while block_start and raw[block_start - 1] is None:
            block_start -= 1
        block_end = index + 1
        while block_end < len(raw) and raw[block_end] is None:
            block_end += 1
        previous_end = raw[block_start - 1][1] if block_start else 0.0
        next_start = raw[block_end][0] if block_end < len(raw) and raw[block_end] else recording_end
        slot = max(0.01, next_start - previous_end) / max(1, block_end - block_start)
        raw[index] = (
            previous_end + slot * (index - block_start),
            previous_end + slot * (index - block_start + 1),
        )

    result: list[list[object]] = []
    previous_end = 0.0
    for token, timing in zip(visible, raw):
        assert timing is not None
        start = max(previous_end, round(timing[0], 3))
        end = max(start + 0.01, round(timing[1], 3))
        result.append([token, start, end])
        previous_end = end
    return result, coverage


def write_json(path: Path, value: object) -> None:
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    temporary.replace(path)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scripts", type=Path, required=True)
    parser.add_argument("--audio-manifest", type=Path, required=True)
    parser.add_argument("--audio-root", type=Path, required=True)
    parser.add_argument("--model", required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--shard-index", type=int, default=0)
    parser.add_argument("--shard-count", type=int, default=1)
    parser.add_argument("--cpu-threads", type=int, default=3)
    parser.add_argument("--limit", type=int)
    args = parser.parse_args()

    scripts = load_object(args.scripts, SCRIPTS_RE)
    audio = load_object(args.audio_manifest, AUDIO_RE)
    selected = [
        (question, passage)
        for index, (question, passage) in enumerate(scripts.items())
        if question in audio and index % args.shard_count == args.shard_index
    ]
    if args.limit is not None:
        selected = selected[: args.limit]
    completed: dict[str, object] = {}
    if args.output.is_file():
        completed = json.loads(args.output.read_text(encoding="utf-8"))
    model = WhisperModel(
        args.model,
        device="cpu",
        compute_type="int8",
        cpu_threads=args.cpu_threads,
        local_files_only=True,
    )
    for position, (question, passage) in enumerate(selected, start=1):
        if question in completed:
            print(f"{position}/{len(selected)} {question}: cached", flush=True)
            continue
        relative = str(audio[question])
        if not relative.startswith(PUBLIC_PREFIX):
            raise ValueError(f"{question}: unexpected audio path {relative}")
        path = args.audio_root / relative.removeprefix(PUBLIC_PREFIX)
        started = time.monotonic()
        segments, info = model.transcribe(
            str(path),
            language="en",
            task="transcribe",
            beam_size=1,
            word_timestamps=True,
            vad_filter=False,
            condition_on_previous_text=False,
            initial_prompt=passage,
        )
        recognized = [
            (word.word, float(word.start), float(word.end))
            for segment in segments
            for word in (segment.words or [])
            if word.start is not None and word.end is not None
        ]
        words, coverage = align_words(passage, recognized)
        completed[question] = {
            "words": words,
            "coverage": round(coverage, 4),
            "duration": round(float(info.duration), 3),
            "method": "faster-whisper-audio-word-alignment-v1",
        }
        write_json(args.output, completed)
        print(
            f"{position}/{len(selected)} {question}: {len(words)} words, "
            f"{coverage:.1%} coverage in {time.monotonic() - started:.1f}s",
            flush=True,
        )


if __name__ == "__main__":
    main()

"""Zero-token word-timestamp & Shorts beat-summary generator using Whisper."""

import argparse
import glob
import json
import os
import re
import shutil
import subprocess
import uuid

import soundfile as sf

HF_CACHE = os.environ.get("HF_HOME", os.path.expanduser("~/.cache/huggingface"))
os.environ.setdefault("HF_HOME", HF_CACHE)
os.environ.setdefault("HUGGINGFACE_HUB_CACHE", HF_CACHE)


def find_ffmpeg() -> str:
    return os.environ.get("FFMPEG_PATH") or shutil.which("ffmpeg") or "ffmpeg"


def probe_duration(media_path: str, ffmpeg: str) -> float:
    """Read exact audio duration in seconds."""
    if media_path.lower().endswith(".wav"):
        return float(sf.info(media_path).duration)
    res = subprocess.run([ffmpeg, "-hide_banner", "-i", media_path], capture_output=True, text=True, encoding="utf-8", errors="ignore")
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
    if not m:
        raise RuntimeError(f"Cannot probe duration of {media_path}")
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))


def group_captions(words: list[dict], max_words: int = 6) -> list[dict]:
    """Group word timestamps into clean Shorts caption phrases by punctuation/pauses."""
    captions: list[dict] = []
    cur: list[dict] = []
    for w in words:
        if cur:
            gap = w["s"] - cur[-1]["e"]
            prev_punct = cur[-1]["w"].endswith((".", ",", "?", "!", ":", ";"))
            if len(cur) >= max_words or gap > 0.35 or (prev_punct and len(cur) >= 2):
                captions.append({
                    "start": round(cur[0]["s"], 3),
                    "end": round(max(cur[-1]["e"], w["s"] if gap <= 0.15 else cur[-1]["e"] + 0.08), 3),
                    "words": cur,
                })
                cur = []
        cur.append(w)
    if cur:
        captions.append({"start": round(cur[0]["s"], 3), "end": round(cur[-1]["e"] + 0.12, 3), "words": cur})
    return captions


def main() -> None:
    p = argparse.ArgumentParser(description="Extract word-synced Shorts captions and compact beat summary")
    p.add_argument("audio_path")
    p.add_argument("out_json")
    p.add_argument("--lang", default="en")
    p.add_argument("--max-dur", type=float, default=0.0)
    p.add_argument("--srt", default=None)
    args = p.parse_args()

    from faster_whisper import WhisperModel

    ffmpeg = find_ffmpeg()
    audio_path = os.path.abspath(args.audio_path)
    out_json = os.path.abspath(args.out_json)
    os.makedirs(os.path.dirname(out_json), exist_ok=True)

    full_dur = probe_duration(audio_path, ffmpeg)
    dur_s = min(full_dur, args.max_dur) if args.max_dur > 0 else full_dur

    tmp_wav = os.path.join(os.path.dirname(out_json), f"_tmp_{uuid.uuid4().hex[:8]}.wav")
    try:
        cmd = [ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", audio_path]
        if args.max_dur > 0:
            cmd += ["-t", f"{dur_s:.3f}"]
        cmd += ["-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", tmp_wav]
        subprocess.run(cmd, check=True)

        model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=16, download_root=HF_CACHE)
        data, _ = sf.read(tmp_wav, dtype="float32")
        segs, _ = model.transcribe(data, language=args.lang or None, word_timestamps=True, vad_filter=True, beam_size=1)

        words: list[dict] = []
        for seg in segs:
            for w in (seg.words or []):
                tok = w.word.strip()
                if not tok:
                    continue
                ws, we = round(float(w.start), 3), round(float(w.end), 3)
                if args.max_dur > 0 and ws >= dur_s - 0.05:
                    continue
                words.append({"w": tok, "s": ws, "e": min(round(dur_s, 3), max(ws + 0.04, we))})
    finally:
        if os.path.exists(tmp_wav):
            os.remove(tmp_wav)

    captions = group_captions(words, max_words=6)
    if captions:
        captions[-1]["end"] = round(min(dur_s, max(captions[-1]["end"], captions[-1]["words"][-1]["e"] + 0.12)), 3)

    beat_summary = [
        f"{c['start']:.2f}-{c['end']:.2f}: {' '.join(x['w'] for x in c['words'])}"
        for c in captions
    ]

    out = {
        "audio_path": audio_path.replace("\\", "/"),
        "duration_s": round(dur_s, 3),
        "captions": captions,
        "beat_summary": beat_summary,
    }
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    print(json.dumps({"out_json": out_json, "duration_s": out["duration_s"], "beat_summary": beat_summary}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

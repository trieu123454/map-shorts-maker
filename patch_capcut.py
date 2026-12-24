"""Patch an editable multi-track CapCut 9.x draft (silent 1080x1920 map + animated editable text + VO + SFX WAVs)."""

import argparse
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.environ.get("AIEDITVIDEO_HOME", r"D:ieditvideo"))
from audio.audio_ops import probe_duration  # noqa: E402
from capcut.patcher import _get_timeline_id, _sync_draft_files, _uid, patch_draft, verify_draft  # noqa: E402
from config import find_ffmpeg  # noqa: E402

DEFAULT_HIGHLIGHT_WORDS = {
    "sticky", "rice", "mortar", "space", "network", "broken", "miles", "china",
    "emperor", "ming", "gobi", "desert", "reeds", "gravel", "stone", "waterproof",
    "super-strong", "earthquakes", "smoke", "fire", "capital", "hours", "puzzle", "human",
}


def _hex_to_rgb01(hex_color: str) -> list[float]:
    h = (hex_color or "#ffffff").lstrip("#")
    if len(h) != 6:
        return [1.0, 1.0, 1.0]
    return [round(int(h[i:i + 2], 16) / 255.0, 4) for i in (0, 2, 4)]


def _make_kf(prop_type: str, points: list[tuple[int, float]]) -> dict:
    return {
        "id": _uid(),
        "material_id": "",
        "property_type": prop_type,
        "keyframe_list": [
            {
                "id": _uid(),
                "curveType": "Line",
                "time_offset": int(t_us),
                "left_control": {"x": 0.0, "y": 0.0},
                "right_control": {"x": 0.0, "y": 0.0},
                "values": [float(val)],
                "string_value": "",
                "graphID": "",
            }
            for t_us, val in points
        ],
    }


def _make_style(font_path: str, font_id: str, size: float, fg_hex: str, sh_hex: str,
                stroke_w: float, sh_alpha: float, length: int, dist: float = 6.0,
                no_glow: bool = False) -> dict:
    strokes = ([{
        "alpha": 1.0,
        "content": {"render_type": "solid", "solid": {"alpha": 1.0, "color": [0.0, 0.0, 0.0]}},
        "width": stroke_w,
        "mode": 0,
    }] if stroke_w > 0 else [])
    shadows = ([] if no_glow else [{
        "alpha": sh_alpha,
        "angle": -45.0,
        "content": {"render_type": "solid", "solid": {"alpha": 1.0, "color": _hex_to_rgb01(sh_hex)}},
        "diffuse": 0.0,
        "distance": float(dist),
        "feather": 0.15,
    }])
    return {
        "bold": True,
        "fill": {"alpha": 1.0, "content": {"render_type": "solid", "solid": {"alpha": 1.0, "color": _hex_to_rgb01(fg_hex)}}},
        "font": {"path": font_path, "id": font_id},
        "strokes": strokes,
        "shadows": shadows,
        "size": float(size),
        "useLetterColor": True,
        "range": [0, int(length)],
    }


def _has_emphasis(txt: str, highlight_words: set[str]) -> bool:
    for tok in txt.split(" "):
        clean = re.sub(r"[^a-z0-9\-]", "", tok.lower())
        if re.search(r"\d", tok) or (clean in highlight_words):
            return True
    return False


def _build_keyframes(meta: dict, dur_us: int) -> list[dict]:
    def clamp_pts(pts: list[tuple[int, float]]) -> list[tuple[int, float]]:
        max_t = max(40_000, dur_us - 10_000)
        out = [(min(t, max_t), v) for t, v in pts]
        dedup: list[tuple[int, float]] = []
        for t, v in out:
            if dedup and t <= dedup[-1][0]:
                dedup[-1] = (t, v)
            else:
                dedup.append((t, v))
        return dedup if len(dedup) >= 2 else [(0, out[0][1]), (max_t, out[-1][1])]

    if meta["kind"] == "subtitle":
        sc = clamp_pts([(0, 0.86), (100_000, 1.04), (166_666, 1.00)])
        return [_make_kf("KFTypeScaleX", sc), _make_kf("KFTypeScaleY", sc)]

    anim_style = meta.get("style", "pop")
    cc_y = float(meta.get("cc_y", 0.0))
    if anim_style == "slam":
        sc = clamp_pts([(0, 1.75), (133_333, 0.93), (233_333, 1.04), (333_333, 1.00)])
        al = clamp_pts([(0, 0.0), (100_000, 1.0)])
        return [_make_kf("KFTypeScaleX", sc), _make_kf("KFTypeScaleY", sc), _make_kf("KFTypeAlpha", al)]
    if anim_style == "swing":
        sc = clamp_pts([(0, 0.55), (166_666, 1.12), (266_666, 0.97), (366_666, 1.00)])
        rot = clamp_pts([(0, -5.0), (166_666, 2.5), (300_000, -1.0), (433_333, 0.0)])
        al = clamp_pts([(0, 0.0), (100_000, 1.0)])
        return [_make_kf("KFTypeScaleX", sc), _make_kf("KFTypeScaleY", sc), _make_kf("KFTypeRotation", rot), _make_kf("KFTypeAlpha", al)]

    sc = clamp_pts([(0, 0.78), (166_666, 1.06), (300_000, 1.00)])
    py = clamp_pts([(0, round(cc_y - 0.045, 4)), (200_000, cc_y)])
    al = clamp_pts([(0, 0.0), (100_000, 1.0)])
    return [_make_kf("KFTypeScaleX", sc), _make_kf("KFTypeScaleY", sc), _make_kf("KFTypePositionY", py), _make_kf("KFTypeAlpha", al)]


def main() -> None:
    p = argparse.ArgumentParser(description="Patch rendered silent map video + animated editable text + VO/SFX WAV tracks into CapCut")
    p.add_argument("draft_dir")
    p.add_argument("storyboard_json")
    p.add_argument("silent_mp4")
    p.add_argument("--no-text", action="store_true", help="Patch video + audio tracks only (skip CapCut text tracks)")
    args = p.parse_args()

    draft_dir = os.path.abspath(args.draft_dir)
    if os.path.exists(os.path.join(draft_dir, ".locked")):
        print(json.dumps({"status": "LOCKED", "message": "Close CapCut Desktop first, then re-run patch_capcut.py."}))
        return

    sb_path = os.path.abspath(args.storyboard_json)
    sb_dir = os.path.dirname(sb_path)
    sb = json.load(open(sb_path, "r", encoding="utf-8"))
    if sb.get("words_json"):
        wp = sb["words_json"] if os.path.isabs(sb["words_json"]) else os.path.join(sb_dir, sb["words_json"])
        wdata = json.load(open(wp, "r", encoding="utf-8"))
        sb.setdefault("audio_path", wdata.get("audio_path"))
        sb.setdefault("duration_s", wdata.get("duration_s"))
        sb.setdefault("captions", wdata.get("captions", []))

    hl_words = set(DEFAULT_HIGHLIGHT_WORDS)
    for w in sb.get("highlight_words", []):
        hl_words.add(str(w).lower())
    no_glow = bool(sb.get("no_glow", False))
    custom_font_path = None
    custom_font_title = None
    cfg_font = sb.get("capcut_font_path")
    if cfg_font and os.path.isfile(str(cfg_font)):
        custom_font_path = str(cfg_font).replace("\\", "/")
        custom_font_title = str(sb.get("capcut_font_title") or os.path.splitext(os.path.basename(cfg_font))[0])
    elif "comic sans" in str(sb.get("font_family", "")).lower() and os.path.isfile(r"C:\Windows\Fonts\comicbd.ttf"):
        custom_font_path = "C:/Windows/Fonts/comicbd.ttf"
        custom_font_title = "Comic Sans MS"

    cat_path = os.path.join(os.path.dirname(__file__), "sfx_catalog.json")
    catalog = json.load(open(cat_path, "r", encoding="utf-8")) if os.path.isfile(cat_path) else {}

    ffmpeg = find_ffmpeg()
    wav_dir = os.path.join(sb_dir, "capcut_audio")
    os.makedirs(wav_dir, exist_ok=True)
    dur_s = float(sb["duration_s"])
    audio_clips: list[dict] = []

    # 1. Lead voiceover as 48kHz stereo PCM WAV + 100ms silent cushion
    vo_wav = os.path.join(wav_dir, "00_voiceover.wav")
    fade_st = max(0.0, dur_s - 0.25)
    subprocess.run([
        ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", sb["audio_path"],
        "-af", f"atrim=0:{dur_s:.3f},asetpts=PTS-STARTPTS,afade=t=out:st={fade_st:.2f}:d=0.25,volume=1.10,apad=pad_dur=0.100",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", vo_wav,
    ], check=True)
    audio_clips.append({
        "file": vo_wav, "start_s": 0.0, "dur_s": probe_duration(vo_wav),
        "name": "VO_Narration", "volume": 1.0,
    })

    # 2. Individual trimmed SFX WAVs (non-destructive, freely editable in CapCut timeline)
    for idx, item in enumerate(sb.get("sfx", []), 1):
        cat = catalog.get(item.get("sfx", ""), {})
        src = item.get("file") or cat.get("file")
        if not src or not os.path.isfile(src):
            continue
        sstart = max(0.0, float(item["start"] if item.get("start") is not None else (cat.get("default_start") or 0.0)))
        sdur = float(item.get("dur") or cat.get("default_dur") or 0.9)
        svol = float(item.get("vol") or cat.get("default_vol") or 0.35)
        at_s = max(0.0, float(item.get("at", 0.0)))
        if at_s >= dur_s - 0.05:
            continue
        sdur = min(sdur, dur_s - at_s)
        out_wav = os.path.join(wav_dir, f"{idx:02d}_{item.get('sfx', 'sfx')}.wav")
        sfade_in = float(item.get("fade_in", 0.08 if sdur >= 1.6 else 0.015))
        sfade = min(0.22, sdur * 0.25)
        subprocess.run([
            ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-i", src,
            "-af", f"atrim=start={sstart:.2f}:end={sstart + sdur:.2f},asetpts=PTS-STARTPTS,afade=t=in:st=0:d={sfade_in:.2f},afade=t=out:st={max(0.05, sdur - sfade):.2f}:d={sfade:.2f},apad=pad_dur=0.100",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", out_wav,
        ], check=True)
        audio_clips.append({
            "file": out_wav, "start_s": round(at_s, 4), "dur_s": probe_duration(out_wav),
            "name": f"SFX_{idx:02d}_{item.get('sfx', 'sfx')}", "volume": svol,
        })

    # 2b. Optional looping background music track (48kHz stereo PCM WAV)
    bgm = sb.get("bgm") or {}
    bgm_file = bgm.get("file")
    if bgm_file and os.path.isfile(bgm_file):
        bgm_wav = os.path.join(wav_dir, "99_bgm.wav")
        b_fade_st = max(0.0, dur_s - 1.0)
        subprocess.run([
            ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-stream_loop", "-1", "-i", bgm_file,
            "-af", f"atrim=0:{dur_s:.3f},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.5,afade=t=out:st={b_fade_st:.2f}:d=1.0,apad=pad_dur=0.100",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", bgm_wav,
        ], check=True)
        audio_clips.append({
            "file": bgm_wav, "start_s": 0.0, "dur_s": probe_duration(bgm_wav),
            "name": "BGM_Music", "volume": float(bgm.get("vol", 0.14)),
        })

    # 3. Editable CapCut native subtitles + staggered 2-stage borderless titles + keyframe metadata
    subtitles: list[dict] = []
    overlays: list[dict] = []
    text_meta: dict[tuple[str, str, int], dict] = {}

    if not args.no_text:
        for c in sb.get("captions", []):
            words_list = c.get("words", [])
            txt = " ".join(w.get("w", "") for w in words_list).strip()
            if not txt:
                continue
            st_s = max(0.0, float(c.get("start", 0.0)))
            en_s = min(dur_s, float(c.get("end", st_s + 1.0)))
            cdur = round(en_s - st_s, 4)
            if cdur < 0.12:
                continue
            emph = _has_emphasis(txt, hl_words)
            fs = 7.7 if emph else 7.3
            fg = "#ffe04d" if emph else "#ffffff"
            subtitles.append({
                "text": txt, "start_s": st_s, "dur_s": cdur,
                "font_size": fs, "border_width": 0.06, "bg_alpha": 0.0,
                "line_max_width": 0.80, "x": 0.0, "y": -0.54,
            })
            rel_words = {
                "start_time": [max(0, int(round((float(w["s"]) - st_s) * 1000))) for w in words_list],
                "end_time": [max(40, int(round((float(w["e"]) - st_s) * 1000))) for w in words_list],
                "text": [str(w.get("w", "")) for w in words_list],
            }
            text_meta[("subtitle", txt, int(round(st_s * 1_000_000)))] = {
                "kind": "subtitle", "fg": fg, "fs": fs, "stroke_w": 0.06, "sh_alpha": 0.72, "words": rel_words,
            }

        for b in sb.get("badges", []):
            main_txt = str(b.get("text", "")).strip()
            if not main_txt:
                continue
            sub_txt = str(b.get("subtext", "")).strip()
            st_s = max(0.0, float(b.get("start_s", 0.0)))
            en_s = min(dur_s, float(b.get("end_s", st_s + 2.0)))
            bdur = round(en_s - st_s, 4)
            if bdur < 0.12:
                continue
            px = float(b.get("x", 540.0)) + float(b.get("dx", 0.0))
            py = float(b.get("y", 900.0)) + float(b.get("dy", 0.0))
            cc_x = round(max(-0.85, min(0.85, (px - 540.0) / 540.0)), 3)
            cc_y = round(max(-0.85, min(0.85, (960.0 - py) / 960.0)), 3)
            cc_fs = round(max(10.5, min(16.2, float(b.get("font_size", 48)) * 0.27)), 1)
            fg = b.get("fg") or "#ffffff"
            bg_light = bool(b.get("bg_light", False))
            main_sw = 0.05 if bg_light else 0.08

            overlays.append({
                "text": main_txt, "start_s": st_s, "dur_s": bdur,
                "font_size": cc_fs, "border_width": main_sw, "bg_alpha": 0.0,
                "line_max_width": 0.88, "x": cc_x, "y": cc_y,
            })
            text_meta[("text", main_txt, int(round(st_s * 1_000_000)))] = {
                "kind": "overlay", "fg": fg, "fs": cc_fs, "cc_y": cc_y,
                "stroke_w": main_sw, "sh_alpha": 0.0 if no_glow else 0.85, "dist": 7.0, "style": b.get("style", "pop"),
            }

            if sub_txt and bdur >= 0.30:
                sub_st = round(st_s + 0.10, 4)
                sub_dur = round(en_s - sub_st, 4)
                sub_y = round(max(-0.85, cc_y - 0.115), 3)
                sub_fs = round(cc_fs * 0.54, 1)
                sub_fg = b.get("sub_fg") or ("#e0f2fe" if fg.lower() in ("#fde047", "#fbbf24") else "#fef08a")
                sub_sw = 0.0 if bg_light else 0.06
                overlays.append({
                    "text": sub_txt, "start_s": sub_st, "dur_s": sub_dur,
                    "font_size": sub_fs, "border_width": sub_sw, "bg_alpha": 0.0,
                    "line_max_width": 0.88, "x": cc_x, "y": sub_y,
                })
                text_meta[("text", sub_txt, int(round(sub_st * 1_000_000)))] = {
                    "kind": "overlay", "fg": sub_fg, "fs": sub_fs, "cc_y": sub_y,
                    "stroke_w": sub_sw, "sh_alpha": 0.0 if no_glow else 0.80, "dist": 6.0, "style": "pop",
                }

    # 4. Patch CapCut draft + force vertical 1080x1920 + apply animations, single-span styles, & words
    res = patch_draft(
        draft_dir=draft_dir,
        video_path=os.path.abspath(args.silent_mp4),
        video_volume=0.0,
        subtitles=subtitles,
        overlays=overlays,
        audio_clips=audio_clips,
    )
    dc_path = os.path.join(draft_dir, "draft_content.json")
    draft = json.load(open(dc_path, "r", encoding="utf-8"))
    sb_w = int(sb.get("width", 1080))
    sb_h = int(sb.get("height", 1920))
    ratio = "16:9" if sb_w > sb_h else "9:16"
    draft["canvas_config"] = {"ratio": ratio, "width": sb_w, "height": sb_h, "background": None}

    for tr in draft.get("tracks", []):
        if tr.get("type") == "text":
            for seg in tr.get("segments", []):
                trange = seg.get("target_timerange", {})
                s_us = trange.get("start", 0)
                d_us = trange.get("duration", 0)
                if s_us + d_us > draft["duration"]:
                    trange["duration"] = max(100_000, draft["duration"] - s_us)

    seg_by_mat = {
        seg.get("material_id"): seg
        for tr in draft.get("tracks", []) if tr.get("type") == "text"
        for seg in tr.get("segments", [])
    }
    for mat in draft.get("materials", {}).get("texts", []):
        cobj = json.loads(mat.get("content", "{}"))
        txt_val = cobj.get("text", "")
        seg = seg_by_mat.get(mat.get("id"))
        st_us = seg.get("target_timerange", {}).get("start", 0) if seg else 0
        dur_us = seg.get("target_timerange", {}).get("duration", 1_000_000) if seg else 1_000_000
        meta = text_meta.get((mat.get("type", "subtitle"), txt_val, st_us))

        font_path = custom_font_path or mat.get("font_path", "")
        font_id = mat.get("font_resource_id", "7182504807289065985")
        if custom_font_path:
            mat["font_path"] = custom_font_path
            mat["font_title"] = custom_font_title
            for fobj in mat.get("fonts", []):
                fobj["path"] = custom_font_path
                fobj["title"] = custom_font_title
        fg_hex = meta["fg"] if meta else "#ffffff"
        fs = meta["fs"] if meta else 7.3
        stroke_w = meta["stroke_w"] if meta else 0.06
        sh_alpha = 0.0 if no_glow else (meta["sh_alpha"] if meta else 0.72)
        dist = meta.get("dist", 6.0) if meta else 6.0

        mat["language"] = "en-US"
        mat["background_alpha"] = 0.0
        mat["text_color"] = fg_hex
        mat["border_width"] = stroke_w
        mat["has_shadow"] = False
        mat["shadow_color"] = "#000000"
        mat["shadow_alpha"] = 0.0
        mat["shadow_smoothing"] = 0.0
        mat["shadow_distance"] = dist
        if meta and meta["kind"] == "subtitle":
            mat["words"] = meta["words"]

        cobj["styles"] = [_make_style(font_path, font_id, fs, fg_hex, "#000000", stroke_w, sh_alpha, len(txt_val), dist, no_glow=no_glow)]
        styled_json = json.dumps(cobj, ensure_ascii=False, separators=(",", ":"))
        mat["content"] = styled_json
        mat["base_content"] = styled_json
        if seg is not None and meta is not None:
            seg["common_keyframes"] = _build_keyframes(meta, dur_us)

    _sync_draft_files(draft_dir, _get_timeline_id(draft_dir), draft)
    ver = verify_draft(draft_dir)
    print(json.dumps({"status": "PATCHED", "canvas": f"{sb_w}x{sb_h}", **res, **ver}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

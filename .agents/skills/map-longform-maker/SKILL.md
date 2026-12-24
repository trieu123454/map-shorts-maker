---
name: map-longform-maker
description: >-
  Chapter-based workflow to produce 15-20 minute 1920x1080 (16:9, 24fps)
  OverSimplified-style cartoon history & natural-map geography videos in
  D:\aieditvideo2 from user voiceover + SFX, stitched via ffmpeg and patched into CapCut.
---

# Map Long-Form Maker (16:9 / 1920x1080)

## Core Rules
1. **Use `engine.html` (`width: 1920`, `height: 1080`, `fps: 24`, `no_captions: true`, `no_glow: true`)** — author compact chapter JSONs inside `D:\aieditvideo2\jobs\<job>\` (`ch01_*.json` .. `chNN_*.json`), never write one-off render scripts.
2. **History vs. Geography Basemap Rule**:
   - **History**: `"basemap": "cartoon"` (bright blue waves, cream continents, bold black ink borders, `"flag_fill"` territories, `"font_family": "\"Comic Sans MS\", \"Arial Rounded MT Bold\", cursive, sans-serif"`).
   - **Geography**: Omit `"basemap"` to use natural **ESRI Satellite World Imagery** with semi-transparent `countries` / `regions`, `routes`, and `pins`. Whenever the East Sea is visible (`scale >= 620`), `engine.html` automatically marks **Hoàng Sa (VN)** and **Trường Sa (VN)**.
3. **YouTube Safety & Clean Long-Form Style**:
   - No karaoke captions across 15–20m (`"no_captions": true`); rely on chapter titles (`badges`), character tags (`label`), and comic **`speech_bubbles`** (`x`, `y`, `tail_x`, `tail_y`, `text`).
   - Keep zero real swastikas (stylized Iron Cross / white circle / X mark only) and use Wikimedia Public Domain archival photos rather than watermarked stock images.
   - Never set `"talk": true` on PNG sprites with drawn mouths.
   - **Zero-bleed scene transitions**: For consecutive `scenes` (Scene A → Scene B at cut time `T`), extend Scene A `end_s: T + 0.18, fade_out: 0` underneath Scene B `start_s: T, fade_in: 0.16` (and set `fade_in: 0` on chapter-start opaque scenes). Avoid harsh anime-ray `zoom_cuts` in long-form — pair clean cross-fades with `whoosh` SFX.
4. **Chunked Chapter Architecture (Fast Iteration & Crash-Safe)**:
   - Split voiceover into chapters of **60–120s** each (`audio_start_s`, `duration_s` pointing at shared `words.json`).
   - Run `node render.mjs chXX.json --preview` -> inspect `chXX_preview.jpg` via `read_file` BEFORE rendering.
   - Render each chapter with `--silent-only`:
     ```powershell
     node D:\aieditvideo2\render.mjs "D:\aieditvideo2\jobs\<job>\ch01.json" --silent-only --out "D:\aieditvideo2\jobs\<job>\ch01_silent.mp4"
     ```
   - Stitch silent chapters losslessly (`ffmpeg -f concat -safe 0 -i list.txt -c copy silent_full.mp4`), mix VO + offset SFX cues into final MP4, and patch CapCut (`video + audio only`) with `--no-text`:
     ```powershell
     D:\aieditvideo\.venv\Scripts\python.exe D:\aieditvideo2\patch_capcut.py "<capcut_draft_dir>" "D:\aieditvideo2\jobs\<job>\full.json" "D:\aieditvideo2\output\<name>.mp4" --no-text
     ```

## Scene Primitives Available for 16:9
- `"scenes"`: `solid` (`color`, `light: true`), `photo` (`img`, `dim`, `zoom`), and **`split_photo`** (left `0..W*0.52` historical photo + black divider + right `W*0.52..W` clean studio stage for Host commentary).
- `"stickers"`: Supports `grid: [cols, rows]`, `row_spacing`, `rot_deg` (tilted/collapsed characters), `gray: true`, `label` / `labels` (`label_dy`, `label_color` — borderless bold white text with thick `#111111` outline below the ground shadow; never wrap character labels in rectangular/pill boxes), `arms`, `waypoints`, and `ground_shadow: true`. **Eye-line rule**: Always check sprite facing direction in `--preview` and set `"flip_x": true` whenever needed so interacting characters face each other eye-to-eye.
- **Hand-drawn / cel-shaded 2D props over coded icons**: Prefer transparent 2D cartoon prop PNGs (`prop_*.png`) for real objects (desk, tombstone, ring, report card, easel, gifts) rather than basic vector `icons`.
- `"speech_bubbles"`: `{"text": "...", "x": 920, "y": 240, "tail_x": 760, "tail_y": 360, "start_s": ..., "end_s": ...}`.
- `"icons"`: Legacy vector icons (`candle`, `music`, `ban`, `heart`, `anger`, etc.) when simple overlays are needed.

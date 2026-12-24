# Cảnh và nhân vật 16:9


- `"scenes"`: `solid` (`color`, `light: true`), `photo` (`img`, `dim`, `zoom`), and **`split_photo`** (left `0..W*0.52` historical photo + black divider + right `W*0.52..W` clean studio stage for Host commentary).
- `"stickers"`: Supports `grid: [cols, rows]`, `row_spacing`, `rot_deg` (tilted/collapsed characters), `gray: true`, `label` / `labels` (`label_dy`, `label_color` — borderless bold white text with thick `#111111` outline below the ground shadow; never wrap character labels in rectangular/pill boxes), `arms`, `waypoints`, and `ground_shadow: true`. **Eye-line rule**: Always check sprite facing direction in `--preview` and set `"flip_x": true` whenever needed so interacting characters face each other eye-to-eye.
- **Hand-drawn / cel-shaded 2D props over coded icons**: Prefer transparent 2D cartoon prop PNGs (`prop_*.png`) for real objects (desk, tombstone, ring, report card, easel, gifts) rather than basic vector `icons`.
- `"speech_bubbles"`: `{"text": "...", "x": 920, "y": 240, "tail_x": 760, "tail_y": 360, "start_s": ..., "end_s": ...}`.
- `"icons"`: Legacy vector icons (`candle`, `music`, `ban`, `heart`, `anger`, etc.) when simple overlays are needed.

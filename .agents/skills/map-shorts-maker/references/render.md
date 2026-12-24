# Âm thanh và xuất video



- For this engine use 1080×1920 at 60 fps. Enable `canvas_encoder: true` for direct WebCodecs encoding and `hq_terrain: true` for full-resolution island textures. Start with `--workers 1` on low-memory machines. Test a short camera move at native size. For fine coastlines try `supersample: 1.3333333333333333` (1440×2560 internally) and compare shimmer at playback speed. Leave `motion_blur` empty by default.
- For continuous moves, sample monotone cubic curves (PCHIP) once per frame. Set `sampled_camera: true` for dense camera and stage keys. Motion groups need explicit `[time,value,"linear"]` samples for cx, cy and scale. Share one curve across overlapping terrain layers. Fade the incoming layer over the opaque outgoing layer.
- Run preview, then test a short silent range with `frame_offset` in frames and `duration_s` in seconds on a storyboard copy. Use the original timeline for layers. For long exports split into contiguous frame ranges, verify decoded counts and join on frame boundaries. Keep the synced audio master independent of older MP4s.
- Check actual voice gaps, captions, UTF-8 symbols such as km², camera speed and alignment on both sides of cuts. Verify constant frame intervals, expected count, audio sync and no unintended freezes or black frames. Inspect a full-size crop before sharpening.
- After verifying the master, remove only disposable intermediates generated in this run. Preserve sources, reusable scene clips, project files and prior deliveries unless the user requests cleanup.


For an explicitly requested voice clone, use jobs/demo/voice.py with an authorized sample as shown in README.md. Keep personal recordings local.

### 1. Prep Audio (`prep_audio.py`)
```powershell
python prep_audio.py "<voice_mp3>" "jobs\<job>\words.json" --lang en
```
Use the printed `beat_summary` for the first pass. Read individual word times for action cues and listen to ambiguous words, numbers and name pronunciations.

### 2. Optional Sticker Cutout (`cutout.py`)
If a new sticker is generated on `#00FF00` background (`--border-only` for trees/green objects):
```powershell
python cutout.py "<raw_img>" "assets\<name>.png"
```

### 3. Storyboard

Xem [chuyển động và bố cục](storyboard.md) trước khi dựng.

### 4. Preview and export
Run from the repository root. Use npm run preview for the example.
For a voiced project use node render.mjs jobs/demo/storyboard.json --preview
and inspect jobs/demo/contact_preview.jpg before rendering.
Export with node render.mjs jobs/demo/storyboard.json --out jobs/demo/final.mp4.
Use --silent-only for a silent storyboard. Check the audio, duration, map labels and attribution before delivery.

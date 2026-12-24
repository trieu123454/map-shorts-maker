---
name: map-shorts-maker
description: >-
  Produce satellite geography explainers and OverSimplified-style 1080x1920 animated
  map Shorts in this repository from user voiceover + SFX using JSON-driven
  engine.html, Whisper word-sync, chroma-keyed 2D stickers, and --preview check.
---

# Map Shorts Maker

## Sharp satellite Shorts in this repository

- For this engine use 1080×1920 at 60 fps. Enable `canvas_encoder: true` for direct WebCodecs encoding and `hq_terrain: true` for full-resolution island textures. Start with `--workers 1` on low-memory machines. Test a short camera move at native size. For fine coastlines try `supersample: 1.3333333333333333` (1440×2560 internally) and compare shimmer at playback speed. Leave `motion_blur` empty by default.
- For continuous moves, sample monotone cubic curves (PCHIP) once per frame. Set `sampled_camera: true` for dense camera and stage keys. Motion groups need explicit `[time,value,"linear"]` samples for cx, cy and scale. Share one curve across overlapping terrain layers. Fade the incoming layer over the opaque outgoing layer.
- Run preview, then test a short silent range with `frame_offset` in frames and `duration_s` in seconds on a storyboard copy. Use the original timeline for layers. For long exports split into contiguous frame ranges, verify decoded counts and join on frame boundaries. Keep the synced audio master independent of older MP4s.
- Check actual voice gaps, captions, UTF-8 symbols such as km², camera speed and alignment on both sides of cuts. Verify constant frame intervals, expected count, audio sync and no unintended freezes or black frames. Inspect a full-size crop before sharpening.
- After verifying the master, remove only disposable intermediates generated in this run. Preserve sources, reusable scene clips, project files and prior deliveries unless the user requests cleanup.

## Strict Low-Token Rules
1. For normal video production, author the storyboard inside `jobs\<job>\` and run `render.mjs`. Keep reusable animation features in `engine.html` and `motion.js` when the user requests engine changes.
2. Reuse user-supplied assets. Keep local files in assets/.
3. **Never write caption timestamps by hand.** Always pass `"words_json"` from `prep_audio.py` (`beat_summary` gives exact timestamps in ~15 lines).
4. **Run `--preview` and inspect the generated contact sheet before full render.** Use 1080×1920 at 60 fps by default for this project's vertical Shorts.

## Workflow

### Satellite geography stories

For a geography Short in the style studied from GeoGlobeTales, use the default satellite basemap. Match camera moves and reveals to the relevant words in the voiceover.

- Give the opening question a visible action. For a broken highway, trace the route across the continent, then mark the gap as the narrator names the interruption.
- For a border story, introduce the two territories in a wide view. Keep their fill colors consistent as the camera closes in on the enclave or crossing. Hold the close view through the phrase that explains the border.
- For a journey, carry the same route color through wide and local views. Use a pin at the current stop and pull back when the narration moves to another region.
- Place a key number or place name beside its subject and keep synced captions in the lower caption area. In the preview, check that the route, border or marker stays visible at both camera scales and that labels clear the captions.

### Motion and timing for geography Shorts

Use `jobs/demo/storyboard.json` as a worked example. Follow the current narration when planning shots. For each explanation, choose a visible change that demonstrates it. For example, follow one cart to a port, move its cargo onto a ship, then follow that ship out to sea. Keep the objects anchored through the camera move.

- On a satellite approach, set `clouds` with start/end seconds, `origin_lon`, `pan` in pixels per degree, opacity and a `dive` curve. Let the three layers drift past the viewer and fade before the close-up. Keep the focal point clear. Only add blur after checking for ghosting on a short sample. Check the cut frame for stale zoom.
- Put related objects in one `motion` group. Its `x,y` are the screen anchor and `cx,cy` are the local coordinates under that anchor. Animate `scale` and the center together. Use absolute seconds throughout. Numeric fields accepted by `at()` support arrays of [second, value] or [second, value, "linear"]. Child `layers` draw in order. Each needs its own `start_s` and `end_s`.
- Use a common polyline for `track.points` and a moving layer's `path`. Animate `progress` from 0 to 1. Start drawing before the vehicle moves, check the tangent, attach smoke to the moving group, and allow time for arrival. A terrain layer uses one square aerial image per storyboard and a land outline in 480×480 local units. Match its `mined` fraction to the animated text value. Label approximate quantities and distinguish illustrative routes from measured geography.
- Build office dialogue from an empty backdrop, separate transparent actors, desk, and props. Position feet on the same floor, match eye lines, and use `acting.neck` as a fraction of sprite height with timed `nod`, `shake`, or `reach` curves. Check that the sleeve color, cut line and arm direction suit the specific actor. Move props between actors on spoken cues. Give short replies room without music.
- Set `preview_times` to seconds covering fast moves, interaction peaks, text, and the last shot. Inspect several frames on each side of transitions and listen to the final mix. Verify exported duration, frame count, cadence, audio peak and voice alignment. Include source information in a companion file where appropriate.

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

### 3. Author `storyboard.json`
Save `jobs\<job>\storyboard.json`:
- `"words_json": "words.json"`, optional `"bgm": {"file": "...", "vol": 0.14}`
- **Basemap & Rich Map Storytelling (History = Cartoon, Geography = Natural Satellite)**: Supports `"basemap": "cartoon"` (hand-drawn sky-blue ocean, cream land with `countryBorders` + bold `#111111` ink coastlines, zero vignette — **default for History shorts**) as well as default ESRI satellite-relief tiles (cached in `assets\tiles\` — **default for Geography shorts**). Countries support `"flag_fill": "uk"|"de"|"de_empire"|"be"|"fr"|"at"` (auto-clips flags to viewport-visible polygons so France excludes overseas territories, replacing redundant floating `map_flags`) or solid `color` + `hatched: true`. Keep country flag colors consistent across map & `country_chars` (prefer modern `"de"` Black–Red–Gold unless user requests historical). Whenever the East Sea is visible (`scale >= 620`), `engine.html` draws and labels **Hoàng Sa (VN)** and **Trường Sa (VN)**. Enrich map beats with `"map_labels"` (country names), `"map_eyes"`, `"crosshairs"`, `"routes"`, and `"smoke_trails"`. Never leave a map static!
- **Multi-Scene Switching (`"scenes"`, `"zoom_cuts"`, `stage_cam`)**: Interleave Map beats with:
  - `{"type": "photo", "img": "<backdrop>.jpg", "dim": 0.08, "zoom": 1.06, "stage_cam": [...]}` (real battlefield/landscape photos for combat, trenches, or outdoor scenes, with optional `stage_cam` keyframes for left/right pan and snap-zoom comedy shots).
  - `{"type": "solid", "color": "#ffffff", "light": true, "stage_cam": [...]}` (whiteboard comedy skits for reactions, diplomacy, bans, or arguments).
  - Add `"zoom_cuts": [{"at": 4.25, "dur": 0.24}]` + `whoosh` SFX for crisp Florida-style speed-zoom transitions between scenes.
- **Characters & Motion (`"stickers"`, `"country_chars"`, `"icons"`, `"video_overlays"`)**:
  - Prefer tight-cropped transparent PNGs (strip any corner sparkles first) and scale characters prominently (`h: 310–360` for standing actors, `h: 400–500` for center solo/map mascots) firmly grounded on the floor (`ground_shadow: true`, never floating in trees/sky).
  - Supports lively, **smooth** `stickers` acting (`waypoints` multi-keyframe movement + `flip_x`, `arms`: `wave|reach_r|reach_l|rage`, `kick_at`, `shoot`, `hop_trail`, `cheer`, `rage`, `march`, `bob`, `float`, `chop`, `pop`) — keep oscillation gentle and fluid, never frantic shaking. **Never set `"talk": true` on PNG sprites that already have drawn faces/mouths** (procedural red mouth ovals misalign on `flip_x` or existing faces).
  - `"country_chars"`: Native vector Country-Shape Meme characters when custom PNGs are unavailable (`uk`, `de`, `de_empire`, or `stripes`). Avoid cluttering scenes with decorative `"arrows"`.
  - `"video_overlays"`: Real chroma-keyed animated sheets (`fire_sheet.png`, `explosion_sheet.png`, `radar_sheet.jpg`) with `layer`: `map|fg|fg_top`, `w`/`h` (aspect-preserved), and `loop: false` for one-shot explosions.
  - `"icons"`: Borderless `anger`, `explosion`, `muzzle` plus `candle`, `music`, `ban`, `heart`, `wall`, `rice`, `mountain`, `fire`, `bricks`, `weapons`, `equipment`.
- Keep outlined labels sparse and clear of captions. Set "no_glow": true for crisp text.
- **Sound timing** Choose effects by the action on screen. Measure the transient or audible peak in the selected audio segment after trimming and set `at` to the action time minus that offset. Check the mixed result at normal speed. Use the louder hits sparingly and keep dialogue clear.
- `"camera"`: `[{"t": 0, "lon": -65, "lat": 45, "scale": 1200}, ...]` (common IDs: `124` CA, `840` US, `826` UK, `250` FR, `276` DE, `643` RU, `156` CN, `392` JP, `704` VN, `056` BE, `496` MN)
- `"countries"`, `"regions"`, `"routes"` (supports `auto_rotate: true` so planes/vehicles turn along the path), `"stickers"` (`anim`: `pop|chop|march|bob|float`, optional `move_to`), `"country_chars"`, `"scenes"`, `"icons"`, `"badges"` (`style`: `pop|slam|swing`), `"pins"`, `"arrows"`, `"rewinds"`, `"shakes"`, `"vintage_ranges"`, `"snow_ranges"`
- Use only audio files supplied or authorized by the user.

### 4. Preview and export
Run from the repository root. Use npm run preview for the example.
For a voiced project use node render.mjs jobs/demo/storyboard.json --preview
and inspect jobs/demo/contact_preview.jpg before rendering.
Export with node render.mjs jobs/demo/storyboard.json --out jobs/demo/final.mp4.
Use --silent-only for a silent storyboard. Check the audio, duration, map labels and attribution before delivery.

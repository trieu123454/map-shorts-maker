# Bố cục và chuyển động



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


## Storyboard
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

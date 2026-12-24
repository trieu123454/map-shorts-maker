import fs from 'fs';
import path from 'path';
import http from 'http';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const CHROME_PATH = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const inflightTiles = new Map();

function parseArgs() {
  const argv = process.argv.slice(2);
  if (!argv.length) throw new Error('Usage: node render.mjs <storyboard.json> [--out <out.mp4>] [--keep-silent <silent.mp4>] [--workers <N>] [--preview]');
  const sbPath = path.resolve(argv[0]);
  let outPath = null;
  let keepSilent = null;
  let mixOnly = null;
  let workers = 0;
  let preview = false;
  let noText = false;
  let silentOnly = false;
  for (let i = 1; i < argv.length; i++) {
    if (argv[i] === '--preview') preview = true;
    else if (argv[i] === '--no-text') noText = true;
    else if (argv[i] === '--silent-only') silentOnly = true;
    else if (argv[i] === '--mix-only') {
      if (!argv[i+1] || argv[i+1].startsWith('--')) throw new Error('--mix-only requires an input video');
      mixOnly = path.resolve(argv[++i]);
    }
    else if (argv[i] === '--out' && argv[i + 1]) outPath = path.resolve(argv[++i]);
    else if (argv[i] === '--keep-silent' && argv[i + 1]) keepSilent = path.resolve(argv[++i]);
    else if (argv[i] === '--workers' && argv[i + 1]) workers = Math.max(1, parseInt(argv[++i], 10) || 1);
  }
  return { sbPath, outPath, keepSilent, workers, preview, noText, silentOnly, mixOnly };
}

function findFfmpeg() {
  return process.env.FFMPEG_PATH || 'ffmpeg';
}

function getOrFetchTile(z, x, y) {
  const cachePath = path.join(ROOT, 'assets', 'tiles', z, x, `${y}.jpg`);
  if (fs.existsSync(cachePath)) return Promise.resolve(fs.readFileSync(cachePath));
  const key = `${z}/${x}/${y}`;
  if (inflightTiles.has(key)) return inflightTiles.get(key);
  const p = (async () => {
    const url = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
    const resp = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(10000) });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const buf = Buffer.from(await resp.arrayBuffer());
    fs.mkdirSync(path.dirname(cachePath), { recursive: true });
    const tmp = `${cachePath}.tmp.${process.pid}.${Date.now()}`;
    fs.writeFileSync(tmp, buf);
    fs.renameSync(tmp, cachePath);
    return buf;
  })().finally(() => inflightTiles.delete(key));
  inflightTiles.set(key, p);
  return p;
}

function startStaticServer() {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
  };
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/favicon.ico') { res.writeHead(204); res.end(); return; }
      const tm = urlPath.match(/^\/tiles\/(\d+)\/(\d+)\/(\d+)\.jpg$/);
      if (tm) {
        getOrFetchTile(tm[1], tm[2], tm[3]).then(buf => {
          res.writeHead(200, { 'Content-Type': 'image/jpeg' });
          res.end(buf);
        }).catch(() => { res.writeHead(404); res.end('Tile unavailable'); });
        return;
      }
      const safeRel = path.normalize(urlPath === '/' ? '/engine.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
      const full = path.join(ROOT, safeRel);
      if (!full.startsWith(ROOT + path.sep) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ server: srv, baseUrl: `http://127.0.0.1:${srv.address().port}` }));
  });
}

function runCommand(bin, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(bin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    p.stderr.on('data', d => { err += d.toString(); });
    p.on('close', code => code === 0 ? resolve() : reject(new Error(`${bin} exited ${code}:\n${err}`)));
  });
}

async function renderPreview(page, sb, outJpg) {
  const dur = Number(sb.duration_s || 15);
  const fps = Number(sb.fps || 30);
  const sbW = Number(sb.width || 1080);
  const sbH = Number(sb.height || 1920);
  const tsList = sb.preview_times?.length ? sb.preview_times :
    [0.06, 0.22, 0.40, 0.58, 0.76, 0.93].map(f => Math.min(dur - 0.1, Math.max(0.1, Number((f * dur).toFixed(2)))));
  const b64 = await page.evaluate((list, fpsVal, isWide) => {
    const src = document.getElementById('stage');
    const grid = document.createElement('canvas');
    const cw = isWide ? 480 : 360, ch = isWide ? 270 : 640;
    grid.width = cw * 3; grid.height = ch * Math.ceil(list.length / 3);
    const gctx = grid.getContext('2d', { willReadFrequently: true });
    list.forEach((ts, idx) => {
      window.renderFrame(Math.round(ts * fpsVal));
      const r = Math.floor(idx / 3), c = idx % 3;
      gctx.drawImage(src, c * cw, r * ch, cw, ch);
      gctx.fillStyle = 'rgba(0,0,0,0.70)';
      gctx.fillRect(c * cw + 8, r * ch + 8, 96, 30);
      gctx.fillStyle = '#00ffff';
      gctx.font = 'bold 18px sans-serif';
      gctx.fillText(`t=${ts.toFixed(1)}s`, c * cw + 16, r * ch + 29);
    });
    return grid.toDataURL('image/jpeg', 0.90).slice(23);
  }, tsList, fps, sbW > sbH);
  fs.writeFileSync(outJpg, Buffer.from(b64, 'base64'));
  console.log('PREVIEW_OK:', outJpg);
}

async function encodeRange(ffmpeg, page, fps, startF, endF, outPath, encArgs, label, sb) {
  if(sb.canvas_encoder){
    const tmp=outPath+'.h264';
    const file=fs.openSync(tmp,'w');
    try {
      await page.exposeFunction('saveChunk',b=>fs.writeSync(file,Buffer.from(b,'base64')));
      await page.evaluate(async (first,last,fps,w,h,offset)=>{
        const src=document.getElementById('stage');
        const dst=document.createElement('canvas');
        dst.width=w; dst.height=h;
        const g=dst.getContext('2d');
        g.imageSmoothingQuality='high';
        let error,pending=Promise.resolve();
        const enc=new VideoEncoder({
          error:e=>{error=e;},
          output:chunk=>{
            const b=new Uint8Array(chunk.byteLength);
            chunk.copyTo(b);
            let str='';
            for(let i=0;i<b.length;i+=16384) str+=String.fromCharCode(...b.subarray(i,i+16384));
            const data=btoa(str);
            pending=pending.then(()=>window.saveChunk(data));
          }
        });
        enc.configure({codec:'avc1.42002a',width:w,height:h,framerate:fps,bitrate:32000000,
          latencyMode:'realtime',avc:{format:'annexb'}});
        for(let i=first;i<last;i++){
          window.renderFrame(i+offset);
          if(src.width!==w) g.drawImage(src,0,0,w,h);
          const frame=new VideoFrame(src.width===w?src:dst,{timestamp:Math.round((i-first)*1e6/fps)});
          enc.encode(frame,{keyFrame:(i-first)%120===0});frame.close();
          if(enc.encodeQueueSize>=4 || (i-first)%30===29){
            await enc.flush();await pending;
          }
          if(error)throw error;
        }
        await enc.flush();await pending;enc.close();
      },startF,endF,fps,sb.width,sb.height,sb.frame_offset||0);
    } finally {fs.closeSync(file);}
    await runCommand(ffmpeg,['-v','error','-y','-r',String(fps),'-i',tmp,'-c:v','copy',outPath]);
    fs.unlinkSync(tmp);
    const bytes=fs.readFileSync(outPath);
    const table=bytes.indexOf('stsz');
    if(table<0 || bytes.readUInt32BE(table+12)!==endF-startF)
      throw new Error('Unexpected encoded frame count for '+label);
    return;
  }
  const proc = spawn(ffmpeg, [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(fps), '-i', 'pipe:0',
    '-c:v', ...encArgs, '-pix_fmt', 'yuv420p', outPath,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = '';
  proc.stderr.on('data', d => { err += d.toString(); });
  for (let f = startF; f < endF; f++) {
    const b64 = await page.evaluate(idx => {
      window.renderFrame(idx);
      return document.getElementById('stage').toDataURL('image/jpeg', 0.96).slice(23);
    }, f+(sb.frame_offset||0));
    if (!proc.stdin.write(Buffer.from(b64, 'base64'))) {
      await new Promise(r => proc.stdin.once('drain', r));
    }
    if ((f - startF + 1) % 150 === 0 || f === endF - 1) {
      console.log(`[${label}] ${f - startF + 1}/${endF - startF} frames`);
    }
  }
  proc.stdin.end();
  const rc = await new Promise(r => proc.on('close', r));
  if (rc !== 0 || !fs.existsSync(outPath) || fs.statSync(outPath).size === 0) {
    throw new Error(`[${label}] encoder ${encArgs[0]} failed (rc=${rc}): ${err}`);
  }
}

async function encodeParallel(ffmpeg, browser, baseUrl, sb, outPath, reqWorkers) {
  const fps = Number(sb.fps || 30);
  const totalFrames = Math.max(1, Math.round(Number(sb.duration_s) * fps));
  const nWorkers = reqWorkers > 0 ? Math.min(reqWorkers, 4) : (totalFrames > 300 ? 3 : 1);
  const encoders = sb.canvas_encoder ? [['canvas']] : [['libx264','-preset','veryfast','-crf','17']];
  const sbDir = path.dirname(outPath);

  let lastErr = '';
  for (const encArgs of encoders) {
    const t0 = Date.now();
    if (nWorkers <= 1) {
      const page = await browser.newPage();
      try {
        await page.goto(`${baseUrl}/engine.html`, { waitUntil: 'networkidle0' });
        await page.evaluate(data => window.initScene(data), sb);
        await encodeRange(ffmpeg, page, fps, 0, totalFrames, outPath, encArgs, 'w0', sb);
        console.log(`Rendered ${totalFrames} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        return;
      } catch (e) {
        lastErr = e.message;
      } finally {
        await page.close();
      }
      continue;
    }

    const chunkSize = Math.ceil(totalFrames / nWorkers);
    const chunks = [];
    for (let i = 0; i < nWorkers; i++) {
      const s = i * chunkSize;
      const e = Math.min(totalFrames, (i + 1) * chunkSize);
      if (s < e) chunks.push({ idx: i, s, e, path: path.join(sbDir, `_chunk_${i}_${Date.now()}.mp4`) });
    }
    const listFile = path.join(sbDir, `_concat_${Date.now()}.txt`);
    const pages = [];
    try {
      for (const ch of chunks) {
        const pg = await browser.newPage();
        pg.on('pageerror', err => console.error(`PAGEERROR[w${ch.idx}]:`, err));
        await pg.goto(`${baseUrl}/engine.html`, { waitUntil: 'networkidle0' });
        await pg.evaluate(data => window.initScene(data), sb);
        pages.push({ pg, ch });
      }
      await Promise.all(pages.map(({ pg, ch }) => encodeRange(ffmpeg, pg, fps, ch.s, ch.e, ch.path, encArgs, `w${ch.idx}`,sb)));
      fs.writeFileSync(listFile, chunks.map(c => `file '${c.path.replace(/'/g, "'\\''")}'`).join('\n'), 'utf8');
      await runCommand(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', outPath]);
      console.log(`Rendered ${totalFrames} frames across ${chunks.length} workers in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      return;
    } catch (e) {
      lastErr = e.message;
    } finally {
      await Promise.all(pages.map(({ pg }) => pg.close().catch(() => {})));
      if (fs.existsSync(listFile)) fs.unlinkSync(listFile);
      for (const ch of chunks) if (fs.existsSync(ch.path)) fs.unlinkSync(ch.path);
    }
  }
  throw new Error(`All encoders failed:\n${lastErr}`);
}

async function mixAudio(ffmpeg, silentMp4, sb, catalog, finalMp4) {
  const dur = Number(sb.duration_s);
  const voPath = sb.audio_path;
  const sfxCues = [];
  for (const item of (sb.sfx || [])) {
    const cat = item.sfx ? catalog[item.sfx] : null;
    const f = item.file || (cat && cat.file);
    if (!f || !fs.existsSync(f)) continue;
    const dur = Number(item.dur || (cat && cat.default_dur) || 0.9);
    sfxCues.push({
      file: f,
      delayMs: Math.max(0, Math.round(Number(item.at || 0) * 1000)),
      start: Math.max(0, Number(item.start ?? (cat && cat.default_start) ?? 0)),
      dur,
      fadeIn: Number(item.fade_in ?? (dur >= 1.6 ? 0.08 : 0.015)),
      fadeOut: Math.min(0.22, dur * 0.25),
      vol: Number(item.vol || (cat && cat.default_vol) || 0.35),
    });
  }

  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', silentMp4, '-i', voPath];
  for (const s of sfxCues) args.push('-i', s.file);
  const hasBgm = !!(sb.bgm && sb.bgm.file && fs.existsSync(sb.bgm.file));
  if (hasBgm) args.push('-stream_loop', '-1', '-i', sb.bgm.file);

  const voStart = Math.max(0, Number(sb.audio_start_s || 0));
  const fadeSt = Math.max(0, dur - 0.25).toFixed(2);
  const filters = [
    `[1:a]atrim=start=${voStart.toFixed(3)}:end=${(voStart + dur).toFixed(3)},asetpts=PTS-STARTPTS,afade=t=out:st=${fadeSt}:d=0.25,volume=1.10,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[vo]`,
  ];
  const tags = ['[vo]'];
  sfxCues.forEach((s, i) => {
    const tag = `s${i}`;
    filters.push(
      `[${i + 2}:a]atrim=start=${s.start.toFixed(2)}:end=${(s.start + s.dur).toFixed(2)},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=${s.fadeIn.toFixed(2)},afade=t=out:st=${Math.max(0.05, s.dur - s.fadeOut).toFixed(2)}:d=${s.fadeOut.toFixed(2)},` +
      `volume=${s.vol},aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,adelay=${s.delayMs}|${s.delayMs}[${tag}]`
    );
    tags.push(`[${tag}]`);
  });
  if (hasBgm) {
    const bIdx = 2 + sfxCues.length;
    const bVol = Number(sb.bgm.vol || 0.14);
    filters.push(
      `[${bIdx}:a]atrim=0:${dur.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=out:st=${fadeSt}:d=0.25,` +
      `volume=${bVol},aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[bgm]`
    );
    tags.push('[bgm]');
  }

  filters.push(`${tags.join('')}amix=inputs=${tags.length}:normalize=0:dropout_transition=0,atrim=0:${dur.toFixed(3)},alimiter=limit=0.92[aout]`);
  args.push('-filter_complex', filters.join(';'), '-map', '0:v:0', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-shortest', finalMp4);
  await runCommand(ffmpeg, args);
}

async function main() {
  const { sbPath, outPath, keepSilent, workers, preview, noText, silentOnly, mixOnly } = parseArgs();
  const sbDir = path.dirname(sbPath);
  const sb = JSON.parse(fs.readFileSync(sbPath, 'utf8'));
  if (sb.words_json) {
    const wp = path.isAbsolute(sb.words_json) ? sb.words_json : path.resolve(sbDir, sb.words_json);
    const wdata = JSON.parse(fs.readFileSync(wp, 'utf8'));
    if (!sb.captions) sb.captions = wdata.captions || [];
    if (!sb.audio_path && wdata.audio_path) sb.audio_path = wdata.audio_path;
    if (!sb.duration_s && wdata.duration_s) sb.duration_s = wdata.duration_s;
  }

  const sbW = Number(sb.width || 1080);
  const sbH = Number(sb.height || 1920);
  const catPath = path.join(ROOT, 'sfx_catalog.json');
  const catalog = fs.existsSync(catPath) ? JSON.parse(fs.readFileSync(catPath, 'utf8')) : {};
  const finalOut = outPath || path.join(sbDir, 'out.mp4');
  fs.mkdirSync(path.dirname(finalOut), { recursive: true });
  if (mixOnly) {
    if (preview || silentOnly || keepSilent || noText) throw new Error('Mixing an existing video only accepts --out');
    if (mixOnly.toLowerCase() === finalOut.toLowerCase()) throw new Error('Choose an output distinct from the input video');
    await mixAudio(findFfmpeg(), mixOnly, sb, catalog, finalOut);
    console.log('MIX_OK:', finalOut);
    return;
  }

  const { server, baseUrl } = await startStaticServer();
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    protocolTimeout: sb.canvas_encoder ? 1800000 : 180000,
    headless: true,
    args: [...((sb.motion?.length || sb.cpu_canvas) ? ['--disable-accelerated-2d-canvas'] : [])],
    defaultViewport: { width: sbW, height: sbH, deviceScaleFactor: 1 },
  });
  try {
    if (preview) {
      const page = await browser.newPage();
      page.on('pageerror', err => console.error('PAGEERROR:', err));
      await page.goto(`${baseUrl}/engine.html`, { waitUntil: 'networkidle0' });
      await page.evaluate(data => window.initScene(data), sb);
      const baseName = path.basename(sbPath, '.json');
      const prevName = baseName === 'storyboard' ? 'contact_preview.jpg' : `${baseName}_preview.jpg`;
      await renderPreview(page, sb, path.join(sbDir, prevName));
      return;
    }

    if (noText) sb.no_text = true;
    const ffmpeg = findFfmpeg();
    if (silentOnly) {
      await encodeParallel(ffmpeg, browser, baseUrl, sb, finalOut, workers);
      console.log('RENDER_OK:', finalOut);
      return;
    }
    const silentMp4 = keepSilent || path.join(sbDir, '_silent_tmp.mp4');
    fs.mkdirSync(path.dirname(silentMp4), { recursive: true });
    await encodeParallel(ffmpeg, browser, baseUrl, sb, silentMp4, workers);
    await mixAudio(ffmpeg, silentMp4, sb, catalog, finalOut);
    if (!keepSilent && fs.existsSync(silentMp4)) fs.unlinkSync(silentMp4);
    console.log('RENDER_OK:', finalOut);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });

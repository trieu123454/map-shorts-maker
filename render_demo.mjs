import fs from 'fs';
import path from 'path';
import http from 'http';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const OUT_DIR = path.join(ROOT, 'output');
const TOTAL_FRAMES = Math.round(18.5 * 30); // 555 frames @ 30fps
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const VO_MP3 = process.env.VO_MP3 || 'jobs/demo/voice.mp3';
const SFX_DIR = process.env.SFX_DIR || 'assets/sfx';

function findFfmpeg() {
  const local = 'D:\\aieditvideo\\bin\\ffmpeg.exe';
  if (fs.existsSync(local)) return local;
  const ccApps = path.join(process.env.LOCALAPPDATA || '.', 'CapCut', 'Apps');
  if (fs.existsSync(ccApps)) {
    const dirs = fs.readdirSync(ccApps).sort().reverse();
    for (const d of dirs) {
      const p = path.join(ccApps, d, 'ffmpeg.exe');
      if (fs.existsSync(p)) return p;
    }
  }
  return 'ffmpeg';
}

function startStaticServer() {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
  };
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      const safeRel = path.normalize(urlPath === '/' ? '/scene.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
      const full = path.join(ROOT, safeRel);
      if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ server: srv, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function runCommand(bin, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(bin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    p.stderr.on('data', d => { err += d.toString(); });
    p.on('close', code => {
      if (code === 0) resolve();
      else reject(new Error(`${bin} exited with ${code}:\n${err}`));
    });
  });
}

async function renderSilentVideo(ffmpeg, baseUrl, outPath) {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
    defaultViewport: { width: 1080, height: 1920, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();
  page.on('pageerror', err => console.error('PAGEERROR:', err));
  page.on('console', msg => { if (msg.type() === 'error') console.error('CONSOLE:', msg.text()); });
  await page.goto(`${baseUrl}/scene.html`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => window.initScene());

  const encProc = spawn(ffmpeg, [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', '30', '-i', 'pipe:0',
    '-c:v', 'h264_qsv', '-global_quality', '18', '-pix_fmt', 'yuv420p', outPath,
  ], { stdio: ['pipe', 'ignore', 'pipe'] });

  let encErr = '';
  encProc.stderr.on('data', d => { encErr += d.toString(); });

  const t0 = Date.now();
  try {
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const b64 = await page.evaluate(idx => {
        window.renderFrame(idx);
        return document.getElementById('stage').toDataURL('image/jpeg', 0.96).slice(23);
      }, f);
      const buf = Buffer.from(b64, 'base64');
      if (!encProc.stdin.write(buf)) {
        await new Promise(r => encProc.stdin.once('drain', r));
      }
      if ((f + 1) % 90 === 0 || f === TOTAL_FRAMES - 1) {
        const dt = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(`Rendered ${f + 1}/${TOTAL_FRAMES} frames (${dt}s elapsed)`);
      }
    }
    encProc.stdin.end();
    await new Promise((resolve, reject) => {
      encProc.on('close', code => code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}:\n${encErr}`)));
    });
  } finally {
    await browser.close();
  }
}

async function mixAudioAndSfx(ffmpeg, silentMp4, finalMp4) {
  // Timed SFX cues aligned to exact visual & narration beats (all trimmed & level-balanced under lead VO)
  const sfxCues = [
    { file: 'stevemotion-camera-click-569825.mp3',                  delayMs: 380,   dur: 0.45, vol: 0.40 },
    { file: 'soraatwod-punch-416719.mp3',                           delayMs: 1740,  dur: 0.60, vol: 0.34 },
    { file: 'litupsubway-key-collect-sfx-522219.mp3',               delayMs: 2550,  dur: 0.85, vol: 0.36 },
    { file: 'ribhavagrawal-woosh-230554.mp3',                       delayMs: 3820,  dur: 1.00, vol: 0.34 },
    { file: 'mrstokes302-pencil-writing-sfx-mrstokes302-534206.mp3',delayMs: 3950,  dur: 1.25, vol: 0.24 },
    { file: 'oxidvideos-ding-small-bell-sfx-411945.mp3',            delayMs: 5650,  dur: 0.68, vol: 0.38 },
    { file: 'sound_garage-glitch-fx-transitions-6-311803.mp3',      delayMs: 6550,  dur: 0.68, vol: 0.35 },
    { file: 'soraatwod-punch-416719.mp3',                           delayMs: 8780,  dur: 0.70, vol: 0.40 },
    { file: 'kauasilbershlachparodes-chutter-click-494024.mp3',     delayMs: 11180, dur: 0.38, vol: 0.40 },
    { file: 'oxidvideos-ding-small-bell-sfx-411945.mp3',            delayMs: 13260, dur: 0.68, vol: 0.38 },
    { file: 'ribhavagrawal-quick-double-swish-sfx-230502.mp3',      delayMs: 15060, dur: 1.05, vol: 0.32 },
    { file: 'stevemotion-camera-click-569825.mp3',                  delayMs: 16200, dur: 0.45, vol: 0.36 },
    { file: 'ribhavagrawal-metal-beaten-sfx-230501.mp3',            delayMs: 16860, dur: 0.80, vol: 0.32 },
    { file: 'litupsubway-key-collect-sfx-522219.mp3',               delayMs: 17840, dur: 0.60, vol: 0.34 },
  ];

  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', silentMp4, '-i', VO_MP3];
  for (const s of sfxCues) {
    args.push('-i', path.join(SFX_DIR, s.file));
  }

  const filters = [
    `[1:a]atrim=0:18.50,asetpts=PTS-STARTPTS,afade=t=out:st=18.25:d=0.25,volume=1.10,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[vo]`,
  ];
  const mixTags = ['[vo]'];
  sfxCues.forEach((s, i) => {
    const inIdx = i + 2;
    const tag = `s${i}`;
    filters.push(
      `[${inIdx}:a]atrim=0:${s.dur},asetpts=PTS-STARTPTS,afade=t=out:st=${Math.max(0.05, s.dur - 0.12).toFixed(2)}:d=0.12,` +
      `volume=${s.vol},aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,adelay=${s.delayMs}|${s.delayMs}[${tag}]`
    );
    mixTags.push(`[${tag}]`);
  });
  filters.push(
    `${mixTags.join('')}amix=inputs=${mixTags.length}:normalize=0:dropout_transition=0,` +
    `atrim=0:18.50,alimiter=limit=0.92[aout]`
  );

  args.push(
    '-filter_complex', filters.join(';'),
    '-map', '0:v:0', '-map', '[aout]',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
    '-shortest', finalMp4
  );

  await runCommand(ffmpeg, args);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const ffmpeg = findFfmpeg();
  const silentMp4 = path.join(OUT_DIR, 'video_silent.mp4');
  const finalMp4 = path.join(OUT_DIR, 'demo_18s.mp4');

  const { server, baseUrl } = await startStaticServer();
  try {
    console.log('Static server:', baseUrl, '| FFmpeg:', ffmpeg);
    await renderSilentVideo(ffmpeg, baseUrl, silentMp4);
    console.log('Mixing voiceover + timed SFX...');
    await mixAudioAndSfx(ffmpeg, silentMp4, finalMp4);
    if (fs.existsSync(silentMp4)) fs.unlinkSync(silentMp4);
    console.log('DONE:', finalMp4);
  } finally {
    server.close();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

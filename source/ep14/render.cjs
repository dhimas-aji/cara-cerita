// Usage:
//   node render.cjs stills 1.5,3,8 [outdir]      -> PNG stills at given seconds
//   node render.cjs video out.mp4 [fps] [workers] -> full render (silent) via ffmpeg
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const VERT = true;
const URL = 'file://' + path.join(__dirname, 'index.html') + (VERT ? '?v' : '');
const W = VERT ? 1080 : 1920, H = VERT ? 1920 : 1080;

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await page.goto(URL);
  await page.evaluate(() => window.ready);
  return page;
}

async function frame(page, t) {
  await page.evaluate(t => window.renderFrame(t), t);
  return page.screenshot({ type: 'png', animations: 'disabled', caret: 'hide', timeout: 180000 });
}

(async () => {
  const [mode, a, b, c] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'] });
  if (mode === 'stills') {
    const dir = b || '/tmp/claude-0/s/442754957704/scratchpad/stills';
    fs.mkdirSync(dir, { recursive: true });
    const page = await openPage(browser);
    for (const t of a.split(',').map(Number)) {
      fs.writeFileSync(path.join(dir, `t${t.toFixed(2)}.png`), await frame(page, t));
    }
    console.log('wrote stills to', dir);
  } else {
    const out = a, fps = +(b || 30), workers = +(c || 4);
    const page0 = await openPage(browser);
    const dur = await page0.evaluate(() => window.DURATION);
    await page0.close();
    const total = Math.round((+process.env.END || dur) * fps), F00 = Math.round((+process.env.START || 0) * fps);
    const per = Math.ceil((total - F00) / workers);
    const tmp = path.join(path.dirname(out), '.segs');
    fs.mkdirSync(tmp, { recursive: true });
    const started = Date.now();
    let done = 0;
    await Promise.all(Array.from({ length: workers }, async (_, w) => {
      const f0 = F00 + w * per, f1 = Math.min(total, f0 + per);
      if (f0 >= f1) return;
      const own = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'] }); const page = await openPage(own);
      const seg = path.join(tmp, `seg${w}.mp4`);
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-pix_fmt', 'yuv420p', '-tune', 'grain',
        '-x264-params', 'keyint=' + fps * 2, seg], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let f = f0; f < f1; f++) {
        const buf = await frame(page, f / fps);
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (++done % 60 === 0) process.stdout.write(`\r${done}/${total} frames  ${((Date.now() - started) / 1000).toFixed(0)}s`);
      }
      ff.stdin.end();
      await new Promise(r => ff.on('close', r));
      await own.close();
    }));
    const list = path.join(tmp, 'list.txt');
    fs.writeFileSync(list, Array.from({ length: workers }, (_, w) => `file 'seg${w}.mp4'`).filter((_, w) => F00 + w * per < total).join('\n'));
    await new Promise(r => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out], { stdio: 'inherit' }).on('close', r));
    console.log(`\nrendered ${total} frames -> ${out} in ${((Date.now() - started) / 1000).toFixed(0)}s`);
  }
  await browser.close();
})();

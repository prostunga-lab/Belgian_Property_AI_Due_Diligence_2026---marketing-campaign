// Rendu de Reels : node video.js <dossier_sortie> <module_videos.js> [nom]
// Chaque vidéo : { duree (s), scenes: [{ de, a, dark, html }] }. Dans une scène,
// un élément avec data-t="1.2" apparaît 1,2 s après le début de la scène.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const { css, logo } = require('./lib.js');
const FPS = 30, W = 1080, H = 1920;

const html = (v) => `<!doctype html><html lang="fr"><meta charset="utf-8"><style>${css(W, H, true, true)}
body{padding:0}
.sc{position:absolute;inset:0;padding:250px 80px 300px;display:flex;flex-direction:column;opacity:0}
.sc.light{background:#f7f3ea;color:#12323a}.sc.dark{background:#1e4a52;color:#fff}
.sc .main{gap:44px}
.sc .step b{font-size:84px}.sc .step small{font-size:52px;margin-top:14px}.sc .num{width:150px;height:150px;font-size:84px;border-radius:34px}.sc li{font-size:50px}
.brand{position:absolute;top:110px;left:80px;z-index:5}
.light .kicker{color:#a8740a}
.light .deco{background:rgba(30,74,82,.07)}
.sc p.sub{font-size:50px}.sc .card .big{font-size:110px}.sc .card .src{font-size:32px}
.vs .card{background:rgba(255,255,255,.1)}.light .vs .card{background:#fff}
.light .card .big{color:#1e4a52}
.foot{position:absolute;left:80px;right:80px;bottom:150px;z-index:5;display:flex;flex-direction:column;gap:18px}
.progress{position:absolute;left:0;top:0;height:10px;background:#f0b429;z-index:6}
</style><body>
${v.scenes.map((s, i) => `<section class="sc ${s.dark === false ? 'light' : 'dark'}" data-de="${s.de}" data-a="${s.a}"><div class="deco"></div><div class="main">${s.html}</div></section>`).join('\n')}
<div class="brand" id="brand">${logo()}<span>BELGIAN IMMO DUE DILIGENCE</span></div>
<div class="foot" id="foot"><div class="url">belgimmo-duediligence.be</div><div class="legal">${v.legal}</div></div>
<div class="progress" id="pg"></div>
<script>
const D=${v.duree};
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
window.at=(t)=>{
  document.getElementById('pg').style.width=(t/D*100)+'%';
  let dark=true;
  for(const s of document.querySelectorAll('.sc')){
    const de=+s.dataset.de,a=+s.dataset.a;
    const op=Math.min(ease((t-de)/0.35),ease((a-t)/0.35));
    s.style.opacity=op; if(op>0.5) dark=s.classList.contains('dark');
    for(const e of s.querySelectorAll('[data-t]')){
      const k=ease((t-de-(+e.dataset.t))/0.5);
      e.style.opacity=k; e.style.transform='translateY('+(1-k)*50+'px)';
    }
    for(const e of s.querySelectorAll('[data-count]')){
      const k=ease((t-de-(+e.dataset.t||0))/1.2), n=+e.dataset.count;
      e.textContent=(e.dataset.pre||'')+Math.round(n*k)+(e.dataset.suf||'');
    }
  }
  const b=document.getElementById('brand'),f=document.getElementById('foot');
  b.style.color=f.style.color=dark?'#fff':'#12323a';
};
</script></body></html>`;

(async () => {
  const [out, mod, seul] = process.argv.slice(2);
  const videos = require(path.resolve(mod));
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const [nom, v] of Object.entries(videos)) {
    if (seul && nom !== seul) continue;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
    const p = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await p.setContent(html(v)); await p.evaluate(() => document.fonts.ready);
    const n = Math.round(v.duree * FPS);
    for (let i = 0; i < n; i++) {
      await p.evaluate(t => window.at(t), i / FPS);
      await p.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 90 });
    }
    // Vignette : image prise au milieu de la 2e scène
    const s2 = v.scenes[Math.min(1, v.scenes.length - 1)];
    await p.evaluate(t => window.at(t), (s2.de + s2.a) / 2);
    await p.screenshot({ path: path.join(out, nom + '-cover.jpg'), type: 'jpeg', quality: 92 });
    await p.close();
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'),
      '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-crf', '20', '-movflags', '+faststart',
      '-c:a', 'aac', '-b:a', '128k', path.join(out, nom + '.mp4')]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('OK', nom, v.duree + ' s');
  }
  await browser.close();
})();

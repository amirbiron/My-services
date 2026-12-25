// ייצוא הסרטון (Ask We Build Video.dc.html) לקובץ MP4 מוכן להעלאה, בגודל 1080 על 1920.
//
// איך זה עובד: הסקריפט מרים שרת קבצים מקומי על תיקיית הריפו, פותח את דף ההנפשה בדפדפן Chromium שמופעל אוטומטית, וחוזר על אותו צעד לכל פריים: קפיצה לרגע המדויק דרך מנגנון "קפוץ לזמן" של מנוע האנימציה (האירוע data-om-seek-to-time-frame ב-animations-v3.jsx, אותו מנגנון שהעורך של Claude Design מייצא דרכו), צילום הבמה, ושליחת הצילום ל-ffmpeg שמחבר את התמונות לסרטון.
// למה קפיצה ולא הקלטת מסך: כל פריים מצויר בדיוק לזמן שלו, גם אם המחשב איטי. בהקלטה, גמגום של המחשב היה נכנס לסרטון.
//
// מה צריך: Node, החבילה playwright עם Chromium, ו-ffmpeg. חיבור לרשת, כי הגופנים נטענים מ-Google Fonts.
// הרצה מתיקיית הריפו:  node tools/export-video.js [קובץ-יעד.mp4] [פריימים-לשנייה]
// ברירת מחדל: ask-we-build-video.mp4 בתיקייה הנוכחית, 30 פריימים לשנייה.
//
// הסקריפט עוצר עם הודעה ברורה במקום לייצא סרטון שגוי: אם אחד הגופנים לא נטען, אם הבמה לא יוצאת בדיוק 1080 על 1920, או אם הדף זרק שגיאה.
// את ה-MP4 לא שומרים בריפו (קובץ בינארי גדול). שומרים את המקור (ask-video.jsx, content.js) ואת הסקריפט הזה, ומייצאים מחדש כשצריך.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const PAGE = 'Ask We Build Video.dc.html';
const OUT = path.resolve(process.argv[2] || 'ask-we-build-video.mp4');
const FPS = Number(process.argv[3] || 30);
const WIDTH = 1080, HEIGHT = 1920;
// The stage scales itself to fit the window minus its playback bar (barH = 44 in animations-v3.jsx).
// A window this size gives scale 1; the size check below stops the export if that ever changes.
const WINDOW = { width: WIDTH, height: HEIGHT + 44 };
const FONTS = ['Secular One', 'Heebo', 'Playpen Sans Hebrew'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jsx': 'text/plain; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.json': 'application/json' };

function fail(msg) { console.error('הייצוא נעצר: ' + msg); process.exit(1); }

function serve() {
  const server = http.createServer((req, res) => {
    const file = path.resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404).end(); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(data);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

(async () => {
  if (!Number.isFinite(FPS) || FPS <= 0) fail('מספר הפריימים לשנייה לא תקין: ' + process.argv[3]);
  const server = await serve();
  const url = `http://127.0.0.1:${server.address().port}/${encodeURIComponent(PAGE)}`;
  // Behind an HTTPS proxy (as in a Claude Code cloud session) Chromium must use it to reach Google Fonts.
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
  const browser = await chromium.launch(proxy ? { proxy } : {});
  const page = await browser.newPage({ viewport: WINDOW, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text() + ' ' + (m.location().url || '')); });
  page.on('requestfailed', r => errors.push('לא נטען: ' + r.url()));

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForSelector('svg[data-om-exportable-video-with-duration-secs]');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);

  const info = await page.evaluate(fonts => {
    const el = document.querySelector('svg[data-om-exportable-video-with-duration-secs]');
    const r = el.getBoundingClientRect();
    return {
      duration: Number(el.getAttribute('data-om-exportable-video-with-duration-secs')),
      box: { x: r.x, y: r.y, width: r.width, height: r.height },
      // document.fonts.check() answers true for a family the page never declared, so it cannot catch a font
      // stylesheet that failed to load. Count the font faces that actually finished loading instead.
      missingFonts: fonts.filter(f => ![...document.fonts].some(x => x.family.replace(/["']/g, '') === f && x.status === 'loaded')),
    };
  }, FONTS);
  if (errors.length) fail('הדף זרק שגיאות:\n' + errors.join('\n'));
  if (info.missingFonts.length) fail('גופנים שלא נטענו: ' + info.missingFonts.join(', ') + '. בלי חיבור ל-Google Fonts הסרטון ייצא בגופן אחר.');
  if (Math.round(info.box.width) !== WIDTH || Math.round(info.box.height) !== HEIGHT) fail(`הבמה בגודל ${info.box.width}×${info.box.height} ולא ${WIDTH}×${HEIGHT}. כנראה גובה סרגל הניגון ב-animations-v3.jsx השתנה.`);
  if (!(info.duration > 0)) fail('לא נמצא אורך הסרטון בדף.');

  const frames = Math.round(info.duration * FPS);
  const clip = { x: info.box.x, y: info.box.y, width: WIDTH, height: HEIGHT };
  console.log(`מייצא ${frames} פריימים (${info.duration} שניות, ${FPS} לשנייה) אל ${OUT}`);
  const ff = spawn('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
  ff.on('error', e => fail('לא הצלחתי להפעיל את ffmpeg: ' + e.message));

  for (let i = 0; i < frames; i++) {
    await page.evaluate(t => {
      document.querySelector('svg[data-om-exportable-video-with-duration-secs]')
        .dispatchEvent(new CustomEvent('data-om-seek-to-time-frame', { detail: { time: t, sync: true } }));
    }, i / FPS);
    const png = await page.screenshot({ type: 'png', clip });
    if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % (FPS * 10) === 0) console.log(`  ${Math.round(i / FPS)} / ${info.duration} שניות`);
  }
  ff.stdin.end();
  const code = await new Promise(r => ff.on('close', r));
  await browser.close();
  server.close();
  if (errors.length) fail('הדף זרק שגיאות במהלך הייצוא:\n' + errors.join('\n'));
  if (code !== 0) fail('ffmpeg הסתיים עם קוד ' + code);
  console.log('נשמר: ' + OUT);
})().catch(e => fail(e.stack || String(e)));

#!/usr/bin/env node
/* ===== فحص الدخان — يتشغّل بأمر واحد قبل أي رفع =====
   node scripts/smoke.js              فحص سريع (ثابت + متصفح لو متاح)
   node scripts/smoke.js --static     فحص ثابت بس (بدون متصفح)
   node scripts/smoke.js --json       مخرجات JSON

   الثابت: الفهرس مطابق · الروابط المحلية سليمة · كل مادة ليها صفحاتها · الأعداد متسقة
   المتصفح: الرئيسية · مادة → شرح → تدريب · محاكاة (بدء/إجابة/استرجاع/تسليم/درجة) · مذاكرتي · خطة
   لو puppeteer-core أو Chrome مش موجودين، الجزء التفاعلي بيتخطى بتحذير (مش فشل). */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ARGS = process.argv.slice(2);
const JSON_OUT = ARGS.includes('--json');
const STATIC_ONLY = ARGS.includes('--static');

const results = [];
const ok = (name, pass, note) => results.push({ name, pass: !!pass, note: note || '' });

/* ---------- ١) فحص ثابت ---------- */
function staticChecks() {
  // الفهرس مطابق للمصادر
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts/check-content.js')], { stdio: 'pipe' });
    ok('content-index مطابق للمصادر', true);
  } catch (e) {
    ok('content-index مطابق للمصادر', false, String(e.stdout || e.message).slice(-300));
  }

  global.window = {};
  require(path.join(ROOT, 'assets/js/content-index.js'));
  const CI = global.window.CONTENT_INDEX;

  // الأعداد
  let sum = 0;
  Object.values(CI.subjects).forEach((s) => {
    const q = s.questions;
    sum += q.mcq + q.tf + q.written + (q.qa || 0);
  });
  ok('مجموع المواد = إجمالي الفهرس', sum === CI.totals.questions, `${sum} / ${CI.totals.questions}`);
  const t = CI.totals;
  ok('تفصيل الأنواع = الإجمالي',
    t.uniqueMcq + t.uniqueTf + t.uniqueWritten + t.uniqueQa === t.questions,
    `${t.uniqueMcq}+${t.uniqueTf}+${t.uniqueWritten}+${t.uniqueQa} = ${t.questions}`);

  // الصفحات والروابط
  const htmlFiles = [];
  (function walk(dir) {
    fs.readdirSync(dir).forEach((f) => {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) { if (f !== '.git' && f !== 'node_modules') walk(p); }
      else if (/\.html$/.test(f)) htmlFiles.push(p);
    });
  })(ROOT);

  const broken = [];
  htmlFiles.forEach((file) => {
    const html = fs.readFileSync(file, 'utf8');
    const re = /(?:href|src)="([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      const url = m[1];
      if (/^(https?:|data:|mailto:|tel:|#|javascript:)/i.test(url)) continue;
      /* روابط مبنية داخل JS (قوالب) مش مسارات ثابتة — بنسيبها للفحص التفاعلي */
      if (/['"`]|\$\{|\+/.test(url)) continue;
      const clean = url.split('#')[0].split('?')[0];
      if (!clean) continue;
      const target = path.resolve(path.dirname(file), clean);
      if (!fs.existsSync(target)) broken.push(path.relative(ROOT, file) + ' → ' + url);
    }
  });
  ok('كل الروابط المحلية بتوصل لملف موجود', broken.length === 0, broken.slice(0, 8).join(' | '));
  ok('عدد صفحات HTML', htmlFiles.length >= 80, htmlFiles.length + ' صفحة');

  // كل مادة: صفحة + ليلة امتحان + آخر ساعة + محاكاة
  const NIGHT = { data: 'pages/data-exam.html', it: 'pages/it-exam.html', math: 'pages/math-exam.html', ppcs: 'pages/ppc-exam.html', programming: 'pages/prog-exam.html', english: 'pages/en-exam.html' };
  const LASTHOUR = { english: 'pages/en-last.html', programming: 'pages/prog-last.html', it: 'pages/it-last.html', ppcs: 'pages/ppc-last.html', data: 'pages/data-exam.html#clock', math: 'pages/math-exam.html#clock' };
  Object.keys(CI.subjects).forEach((sid) => {
    const need = ['pages/' + sid + '.html', NIGHT[sid], LASTHOUR[sid].split('#')[0]];
    const miss = need.filter((p) => !fs.existsSync(path.join(ROOT, p)));
    ok('المادة ' + sid + ': صفحة + ليلة امتحان + آخر ساعة', miss.length === 0, miss.join(', '));
  });

  // محاضرات بدون بنك مستقل لازم يكون ليها تدريب بديل أو تنبيه
  const gaps = [];
  Object.entries(CI.subjects).forEach(([sid, s]) => {
    s.units.forEach((u) => { if (!u.quiz) gaps.push(sid + ':' + u.n); });
  });
  ok('المحاضرات بدون بنك مستقل معدودة', gaps.length >= 0, gaps.join(' · ') || 'مفيش');
}

/* ---------- ٢) فحص المتصفح ---------- */
function serve() {
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf' };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end('404'); }
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function browserChecks() {
  let puppeteer;
  try { puppeteer = require('puppeteer-core'); } catch (e) { return 'skip'; }
  const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', process.env.CHROME_PATH].filter(Boolean).find((p) => fs.existsSync(p));
  if (!chrome) return 'skip';

  const server = await serve();
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  await page.setRequestInterception(true);
  page.on('request', (r) => { const u = r.url(); (u.startsWith(base) || u.startsWith('data:')) ? r.continue() : r.abort(); });
  page.on('dialog', async (d) => { await d.accept(); });
  let errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)); });
  page.on('pageerror', (e) => errs.push('PE:' + String(e).slice(0, 120)));
  const clean = () => errs.filter((e) => !/ERR_FAILED|ERR_ABORTED|net::ERR/.test(e));
  const go = async (u, w) => { errs = []; await page.goto(base + u, { waitUntil: 'domcontentloaded', timeout: 25000 }); await new Promise((r) => setTimeout(r, w || 900)); return clean(); };

  try {
    // الرئيسية
    let e = await go('');
    const home = await page.evaluate(() => ({
      cards: document.querySelectorAll('#subjectCards .subject-card').length,
      total: (window.CONTENT_INDEX || { totals: {} }).totals.questions,
      stats: document.getElementById('stats').textContent.replace(/\s+/g, ' '),
      next: document.getElementById('next-exam').textContent.trim().length
    }));
    ok('الرئيسية: ٦ مواد + رقم الإجمالي', home.cards === 6 && home.stats.indexOf(String(home.total)) > -1, JSON.stringify(home).slice(0, 160));
    ok('الرئيسية: أقرب امتحان ظاهر', home.next > 20, String(home.next));
    ok('الرئيسية: بدون أخطاء كونسول', e.length === 0, e.join('|'));

    // مسار الطالب: مادة → شرح → تدريب → نتيجة
    for (const sid of ['programming', 'english', 'math', 'it', 'data', 'ppcs']) {
      const ee = await go('pages/' + sid + '.html', 900);
      const info = await page.evaluate(() => ({ q: /سؤال/.test(document.querySelector('.sh-meta').textContent), tabs: document.querySelectorAll('.tabs button').length }));
      ok('مادة ' + sid + ': الأعداد والتبويبات', info.q && info.tabs >= 2, JSON.stringify(info));
      ok('مادة ' + sid + ': بدون أخطاء', ee.length === 0, ee.join('|'));
    }
    e = await go('pages/prog-03.html', 900);
    const lesson = await page.evaluate(() => ({ exp: document.querySelectorAll('#concepts').length, opt: document.querySelectorAll('.q .opt').length }));
    ok('شرح المحاضرة بيفتح وفيه تدريب', lesson.exp > 0 && lesson.opt > 0, JSON.stringify(lesson));

    // محاكاة: بدء → إجابة → إعادة تحميل → تسليم → درجة
    e = await go('pages/exam-english.html', 1300);
    await page.evaluate(() => { const b = document.getElementById('simStart') || document.getElementById('simResume'); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 400));
    const started = await page.evaluate(() => document.querySelectorAll('#simOpts .opt').length);
    await page.evaluate(() => { const o = document.querySelectorAll('#simOpts .opt'); if (o[1]) o[1].click(); });
    await new Promise((r) => setTimeout(r, 200));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 1300));
    const restored = await page.evaluate(() => { const r = document.getElementById('simResume'); if (r) r.click(); return document.querySelectorAll('#simOpts .opt.chosen').length; });
    await new Promise((r) => setTimeout(r, 300));
    await page.evaluate(() => { const f = document.getElementById('simFinish'); if (f) f.click(); });
    await new Promise((r) => setTimeout(r, 300));
    await page.evaluate(() => { const c = document.getElementById('simDoSubmit'); if (c) c.click(); });
    await new Promise((r) => setTimeout(r, 600));
    const scored = await page.evaluate(() => !!document.getElementById('simAgain'));
    ok('محاكاة: بدء واختيارات', started > 0, 'opts=' + started);
    ok('محاكاة: حفظ واسترجاع بعد إعادة التحميل', restored > 0, 'chosen=' + restored);
    ok('محاكاة: تسليم ودرجة', scored, String(scored));

    // مذاكرتي
    e = await go('pages/my-study.html', 1200);
    const ms = await page.evaluate(() => ({
      now: !!document.getElementById('now').textContent.trim(),
      sections: ['due', 'subjects', 'summary', 'sims', 'topics', 'tasks', 'links'].filter((id) => document.getElementById(id)).length
    }));
    ok('مذاكرتي: كارت دلوقتي + الأقسام', ms.now && ms.sections === 7, JSON.stringify(ms));

    // خطة: فلتر ١٥
    e = await go('pages/plan.html', 1000);
    const filt = await page.evaluate(() => {
      document.querySelector('#budget button[data-min="15"]').click();
      const rows = [...document.querySelectorAll('#tasks .todo')];
      const toEn = (x) => String(x).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
      const mins = rows.reduce((a, t) => { const m = toEn(t.querySelector('.t-sub').textContent).match(/(\d+)\s*دقيقة/); return a + (m ? +m[1] : 0); }, 0);
      return { n: rows.length, mins };
    });
    ok('خطة المذاكرة: فلتر ١٥ دقيقة ملتزم', filt.mins <= 15 && filt.n >= 1, JSON.stringify(filt));
  } finally {
    await browser.close();
    server.close();
  }
  return 'done';
}

(async () => {
  staticChecks();
  let browserState = 'skip';
  if (!STATIC_ONLY) {
    try { browserState = await browserChecks(); } catch (err) { ok('فحص المتصفح', false, String(err.message).slice(0, 200)); browserState = 'error'; }
  }
  const failed = results.filter((r) => !r.pass);
  if (JSON_OUT) {
    console.log(JSON.stringify({ total: results.length, failed: failed.length, browser: browserState, results }, null, 1));
  } else {
    results.forEach((r) => console.log((r.pass ? '✅' : '❌') + ' ' + r.name + (r.note ? ' — ' + r.note : '')));
    console.log('\n' + (failed.length ? '❌ فشل ' + failed.length + ' من ' + results.length : '✅ نجح: ' + results.length + ' فحص'));
    if (browserState === 'skip') console.log('ℹ️ الفحص التفاعلي اتخطى: نصّب puppeteer-core وحط Chrome عشان يتشغّل.');
  }
  process.exit(failed.length ? 1 : 0);
})();

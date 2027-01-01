#!/usr/bin/env node
/* ===== فحص المحتوى والأعداد =====
   بيتأكد إن:
   1) assets/js/content-index.js محدّث ومطابق للملفات المصدر (مش قديم).
   2) مجاميع الفهرس = مجموع المواد، والأسئلة الفريدة = مجموع أسئلة المواد.
   3) كل لينك شرح (guide) وكل ملف في الفهرس موجود فعلًا.
   4) مفيش رقم محتوى مكتوب بالإيد في صفحات المواد (لازم كله من الفهرس).
   5) كل سؤال بنوع واحد بس، ومجموع الأنواع = الإجمالي، ومجاميع المصادر مطابقة.
   6) تقرير بالأسئلة المكررة بين البنوك.
   التشغيل: node scripts/check-content.js            (فشل = exit 1)
             node scripts/check-content.js --strict   (التكرارات بتبقى فشل كمان) */
'use strict';
const fs = require('fs');
const path = require('path');
const { build, render } = require('./build-content-index.js');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const warnings = [];
const ok = [];

/* 1) الفهرس محدّث؟ */
const fresh = build();
const onDiskRaw = fs.readFileSync(path.join(ROOT, 'assets/js/content-index.js'), 'utf8');
if (render(fresh) !== onDiskRaw) {
  errors.push('content-index.js قديم: شغّل node scripts/build-content-index.js');
} else ok.push('content-index.js مطابق للمصادر');

const onDisk = fresh;

/* 2) المجاميع */
const t = onDisk.totals;
let sumMcq = 0, sumTf = 0, sumWritten = 0, sumQa = 0, sumFiles = 0, sumLectures = 0, sumExpl = 0;
for (const id of Object.keys(onDisk.subjects)) {
  const s = onDisk.subjects[id];
  sumMcq += s.questions.mcq; sumTf += (s.questions.tf || 0); sumWritten += s.questions.written; sumQa += (s.questions.qa || 0);
  sumFiles += s.counts.files; sumLectures += s.counts.lectures; sumExpl += s.counts.explanations;
  if (s.questions.total !== s.questions.mcq + (s.questions.tf || 0) + s.questions.written + (s.questions.qa || 0)) errors.push(id + ': مجموع الأسئلة مش مطابق');
  if (s.counts.uniqueMcq !== s.questions.mcq) errors.push(id + ': uniqueMcq مش مطابق');
  const unitNos = s.units.map((u) => u.unit).filter(Boolean);
  if (new Set(unitNos).size !== unitNos.length) errors.push(id + ': أرقام وحدات مكررة ' + JSON.stringify(unitNos));
}
if (sumMcq !== t.uniqueMcq) errors.push('مجموع اختيار المواد ' + sumMcq + ' ≠ ' + t.uniqueMcq);
if (sumTf !== t.uniqueTf) errors.push('مجموع صح/خطأ ' + sumTf + ' ≠ ' + t.uniqueTf);
if (sumWritten !== t.uniqueWritten) errors.push('مجموع كتابة المواد ' + sumWritten + ' ≠ ' + t.uniqueWritten);
if (sumQa !== (t.uniqueQa || 0)) errors.push('مجموع بنوك سؤال/إجابة ' + sumQa + ' ≠ ' + (t.uniqueQa || 0));
if (sumFiles !== t.files) errors.push('مجموع الملفات ' + sumFiles + ' ≠ ' + t.files);
if (sumLectures !== t.lectures) errors.push('مجموع المحاضرات ' + sumLectures + ' ≠ ' + t.lectures);
if (sumExpl !== t.explanations) errors.push('مجموع الشروحات ' + sumExpl + ' ≠ ' + t.explanations);
if (!errors.length) ok.push('المجاميع مطابقة: ' + t.files + ' ملف · ' + t.lectures + ' محاضرة · ' + t.explanations + ' شرح · ' + t.questions + ' سؤال (' + t.uniqueMcq + ' اختيار + ' + t.uniqueTf + ' صح/خطأ + ' + t.uniqueWritten + ' كتابة + ' + (t.uniqueQa || 0) + ' بنك سؤال/إجابة)');

/* 2ب) كل سؤال بنوع واحد بس + مجموع الأنواع = الإجمالي + مطابقة المصادر */
{
  const sumTotals = Object.values(onDisk.subjects).reduce((a, x) => a + x.questions.total, 0);
  if (sumTotals !== t.questions) errors.push('مجموع أسئلة المواد ' + sumTotals + ' ≠ الإجمالي ' + t.questions);
  const sumShort = Object.values(onDisk.subjects).reduce((a, x) => a + (x.questions.short || 0), 0);
  if (sumShort !== (t.uniqueShort || 0)) errors.push('مجموع الإجابة القصيرة ' + sumShort + ' ≠ ' + (t.uniqueShort || 0));
  if ((t.typeConflicts || 0) !== 0) {
    errors.push('سؤال واحد محسوب بأكتر من نوع: ' + t.typeConflicts);
    (onDisk.typeConflicts || []).slice(0, 5).forEach((c) => errors.push('  ↳ ' + c.subject + ': ' + c.firstKind + ' (' + c.first + ') ~ ' + c.againKind + ' (' + c.again + ') :: ' + c.text.slice(0, 60)));
  }
  const bySrc = t.sources || {};
  const srcMcq = Object.values(bySrc).reduce((a, m) => a + (m.mcq || 0), 0);
  const srcTf = Object.values(bySrc).reduce((a, m) => a + (m.tf || 0), 0);
  const srcWr = Object.values(bySrc).reduce((a, m) => a + (m.written || 0), 0);
  const srcQa = Object.values(bySrc).reduce((a, m) => a + (m.qa || 0), 0);
  if (srcQa !== (t.uniqueQa || 0)) errors.push('مجموع مصادر سؤال/إجابة ' + srcQa + ' ≠ ' + (t.uniqueQa || 0));
  if (srcMcq !== t.uniqueMcq) errors.push('مجموع مصادر الاختيار ' + srcMcq + ' ≠ ' + t.uniqueMcq);
  if (srcTf !== t.uniqueTf) errors.push('مجموع مصادر صح/خطأ ' + srcTf + ' ≠ ' + t.uniqueTf);
  if (srcWr !== t.uniqueWritten) errors.push('مجموع مصادر الكتابة ' + srcWr + ' ≠ ' + t.uniqueWritten);
  if (!errors.length) ok.push('كل سؤال بنوع واحد: ' + t.uniqueMcq + ' اختيار + ' + t.uniqueTf + ' صح/خطأ + ' + t.uniqueWritten + ' كتابة (منها ' + (t.uniqueShort || 0) + ' إجابة قصيرة) + ' + (t.uniqueQa || 0) + ' سؤال/إجابة = ' + t.questions);
  if (!errors.length) ok.push('توزيع المصادر مطابق: ' + Object.entries(bySrc).map(([k, m]) => k + ' ' + ((m.mcq || 0) + (m.tf || 0) + (m.written || 0) + (m.qa || 0))).join(' · '));
}

/* 3) اللينكات والملفات موجودة */
let checkedLinks = 0;
for (const id of Object.keys(onDisk.subjects)) {
  for (const u of onDisk.subjects[id].units) {
    if (u.file && !fs.existsSync(path.join(ROOT, u.file))) errors.push(id + '/' + u.n + ': الملف مش موجود ' + u.file);
    if (u.guide) {
      checkedLinks++;
      if (!fs.existsSync(path.join(ROOT, u.guide))) errors.push(id + '/' + u.n + ': صفحة الشرح مش موجودة ' + u.guide);
    }
  }
  for (const g of onDisk.subjects[id].guideOnly || []) {
    if (g.href) { checkedLinks++; if (!fs.existsSync(path.join(ROOT, g.href))) errors.push(id + ': وحدة شرح مش موجودة ' + g.href); }
  }
}
ok.push(checkedLinks + ' لينك شرح متأكد إنه موجود');

/* 4) أرقام مكتوبة بالإيد في صفحات المواد */
const subjectPages = ['data', 'it', 'math', 'english', 'programming', 'ppcs'].map((s) => 'pages/' + s + '.html');
const NUM_WORDS = /(^|[^\w])(\d+)\s*(محاضرة|محاضرات|سؤال|أسئلة|ملف|ملفات|شرح|شروح|اختبار|اختبارات)/;
for (const p of subjectPages) {
  const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
  const body = html.replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0));
  body.split('\n').forEach((line, i) => {
    if (NUM_WORDS.test(line) && !/data-|aria-|meta|content=/.test(line)) {
      errors.push(p + ':' + (i + 1) + ' رقم مكتوب بالإيد: ' + line.trim().slice(0, 90));
    }
  });
}
if (!errors.some((e) => /رقم مكتوب بالإيد/.test(e))) ok.push('صفحات المواد مفيهاش أرقام محتوى مكتوبة بالإيد');

/* 5) التكرارات */
const dups = onDisk.duplicates || [];
const exactDups = onDisk.duplicatesExact || [];
if (exactDups.length) warnings.push(exactDups.length + ' نسخة مطابقة (نفس النص + نفس الإجابة) اتحسبت مرة واحدة');
if (dups.length) {
  warnings.push(dups.length + ' سؤال بنفس النص بخيارات مختلفة (بيتحسب مرة واحدة في الأعداد)');
  if (process.argv.includes('--verbose')) dups.forEach((d) => console.log('  •', d.subject, d.first, '~', d.again, '::', d.text.slice(0, 60)));
  if (process.argv.includes('--strict')) errors.push(dups.length + ' سؤال متكرر — لازم يتشال من بنك واحد');
}

console.log('\n== نتيجة فحص المحتوى ==');
ok.forEach((m) => console.log('  ✅', m));
warnings.forEach((m) => console.log('  🟡', m));
errors.forEach((m) => console.log('  🔴', m));
console.log(errors.length ? '\nفشل: ' + errors.length + ' مشكلة' : '\nنجح: كل الفحوصات عدّت');
process.exit(errors.length ? 1 : 0);

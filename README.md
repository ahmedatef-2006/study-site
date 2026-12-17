# مذكرات الدراسة — أحمد محمد عاطف

موقع ثابت (static) لكل مواد الترم: محاضرات PDF، ملفات مراجعة، وملخصات سريعة لكل مادة.

الموقع بيشتغل من غير إنترنت ومن غير سيرفر: مفيش JavaScript، مفيش أي مكتبة خارجية، مفيش خطوط من النت. كل حاجة ملفات محلية.

## المواد

| المادة | الكود | الصفحة |
| --- | --- | --- |
| البرمجة — Programming | FAC112 | `pages/programming.html` |
| أساسيات البيانات — Data Fundamentals | AID125 | `pages/data-fundamentals.html` |
| أساسيات تكنولوجيا المعلومات — IT Essentials | ICT112 | `pages/it-essentials.html` |
| الرياضيات — Mathematics | — | `pages/mathematics.html` |
| الإنجليزية والصينية — English & Chinese | — | `pages/english-chinese.html` |

## شكل الريبو

```
index.html            الصفحة الرئيسية
pages/                صفحة HTML لكل مادة
css/style.css         كل التصميم في ملف واحد
files/
  programming/        محاضرات البرمجة (PDF)
  data-fundamentals/  محاضرات أساسيات البيانات
  it-essentials/      محاضرات أساسيات IT
  mathematics/        محاضرات الرياضيات
  english-chinese/    محاضرات الإنجليزي
  review/             ملفات المراجعة
.nojekyll             بيخلي GitHub Pages ينشر الملفات زي ما هي
```

## إزاي تضيف محاضرة جديدة

1. حطّ ملف الـ PDF في فولدر المادة جوّه `files/` (مثلًا `files/programming/08-sets.pdf`).
2. افتح صفحة المادة في `pages/`، وانسخ سطر `<a class="file" ...>` وزوّده تحت آخر سطر، وغيّر العنوان واسم الملف.
3. اعمل commit و push. الصفحة بتتحدّث لوحدها.

## إزاي تعدّل التصميم

كل الألوان والمسافات في أول `css/style.css` جوّه `:root`. غيّر `--accent` وهيتغيّر لون الموقع كله. الموقع بيدعم الوضع الليلي تلقائيًا حسب إعداد الموبايل.

## النشر

الموقع منشور بـ GitHub Pages من فرع `main` وفولدر الجذر (root). أي تعديل بتعمله على `main` بيتنشر خلال دقيقة تقريبًا على:

`https://ahmedatef-2006.github.io/study-site/`

## ملاحظة

ملفات المحاضرات دي مواد الكلية، ومحتواها مش من كتابتي — دي ملفات الدكاترة والمساعدين. اللي مني هو ترتيب الصفحات والملخصات.

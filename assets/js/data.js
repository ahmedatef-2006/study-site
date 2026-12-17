/* ===== بيانات المنصة — عدّلها من صفحة الإدارة أو من هنا مباشرة ===== */
const SITE = {
  name: "منصة الدفعة",
  sub: "الذكاء الاصطناعي وتكنولوجيا البيانات · NCTU",
  batch: "دفعة 2026 / 2027",
  tagline: "كل المحاضرات، الاختبارات، والمواعيد في مكان واحد."
};

const SUBJECTS = [
  {
    id: "programming", name: "البرمجة", en: "Programming I (Python)", code: "FAC112",
    accent: "#5B8CFF", icon: "code", keywords: "python loop list function file قوائم دوال ملفات خوارزمية",
    blurb: "بايثون من الصفر: الخوارزميات، المتغيرات، الشروط، الحلقات، الدوال، الملفات، والقوائم.",
    lectures: [
      {n:"01", title:"حل المشكلات والخوارزميات", file:"files/programming/01-problem-solving-algorithms.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"مقدمة إلى بايثون والبرمجة", file:"files/programming/02-intro-to-python.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"أنواع البيانات والتعبيرات والمعاملات", file:"files/programming/03-data-types-expressions-operators.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"الجمل الشرطية", file:"files/programming/04-condition-statements.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"الحلقات وبنى التحكم", file:"files/programming/05-loops-and-control-structures.pdf", meta:"محاضرة · PDF"},
      {n:"06", title:"الدوال والبرمجة المعيارية", file:"files/programming/06-functions-and-modular-programming.pdf", meta:"محاضرة · PDF"},
      {n:"07", title:"التعامل مع الملفات", file:"files/programming/07-file-handling.pdf", meta:"محاضرة · PDF"},
      {n:"08", title:"التعامل مع القوائم (Lists)", file:"files/programming/08-lists-manipulations.pdf", meta:"محاضرة · PDF"}
    ],
    extra: [
      {title:"خطة المادة كاملة", file:"files/programming/course-plan.pdf", meta:"مرجع · PDF"}
    ]
  },
  {
    id: "data", name: "أساسيات البيانات", en: "Data Fundamentals", code: "AID125",
    accent: "#22C39B", icon: "database", keywords: "pandas csv json cleaning preprocessing excel تنظيف بيانات",
    blurb: "البيانات من أول ما بتتجمع لحد ما تتنضّف وتتحوّل لتحليل وقرار.",
    lectures: [
      {n:"01", title:"مقدمة في البيانات ودورة حياتها", file:"files/data-fundamentals/01-introduction-to-data-lifecycle.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"أنواع البيانات وصيغها", file:"files/data-fundamentals/02-data-types-and-formats.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"توتوريال: أنواع البيانات وصيغها", file:"files/data-fundamentals/02-tutorial-data-types-and-formats.pdf", meta:"توتوريال · PDF"},
      {n:"04", title:"طرق ومصادر جمع البيانات", file:"files/data-fundamentals/03-data-collection-methods.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"جودة البيانات والمشكلات الشائعة", file:"files/data-fundamentals/04-data-quality-problems.pdf", meta:"محاضرة · PDF"},
      {n:"06", title:"تنظيف البيانات بـ Python و Pandas", file:"files/data-fundamentals/05-data-cleaning.pdf", meta:"محاضرة · PDF"},
      {n:"07", title:"تجهيز البيانات للتحليل وتعلّم الآلة", file:"files/data-fundamentals/07-data-preprocessing.pdf", meta:"محاضرة · PDF"},
      {n:"08", title:"لابل 1: دورة حياة البيانات على بيانات خام", file:"files/data-fundamentals/lab-01-data-lifecycle.pdf", meta:"لاب · PDF"}
    ],
    extra: [
      {title:"خطة المادة كاملة", file:"files/data-fundamentals/course-plan.pdf", meta:"مرجع · PDF"},
      {title:"سكشن 4 — العروض التقديمية", file:"files/data-fundamentals/section-04.pdf", meta:"سكشن · PDF"},
      {title:"ملف تدريب: messy_HR_data.csv", file:"files/data-fundamentals/messy-hr-data.csv", meta:"داتا سيت · CSV"},
      {title:"Pandas Cheat Sheet", file:"files/data-fundamentals/pandas-cheat-sheet.pdf", meta:"مرجع سريع · PDF"},
      {title:"Scikit-Learn Cheat Sheet", file:"files/data-fundamentals/sklearn-cheat-sheet.pdf", meta:"مرجع سريع · PDF"}
    ]
  },
  {
    id: "it", name: "أساسيات تكنولوجيا المعلومات", en: "IT Essentials", code: "ICT112",
    accent: "#FFA93C", icon: "cpu", keywords: "hardware ram cpu motherboard esd هاردوير مكونات",
    blurb: "من الـ IT كوظيفة لحد مكونات الكمبيوتر، السلامة، والصيانة الوقائية.",
    lectures: [
      {n:"01", title:"مقدمة في أنظمة الحوسبة", file:"files/it-essentials/01-it-essentials.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"مكونات الكمبيوتر", file:"files/it-essentials/02-it-essentials.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"توتوريال 1: أنظمة الحوسبة", file:"files/it-essentials/ict112-tutorial-1.pdf", meta:"توتوريال · PDF"},
      {n:"04", title:"توتوريال مكونات الكمبيوتر", file:"files/it-essentials/pc-components-tutorial.pdf", meta:"توتوريال · PDF"},
      {n:"05", title:"على اللوحة الأم (On the Motherboard)", file:"files/it-essentials/05-on-the-motherboard.pdf", meta:"محاضرة · PDF"},
      {n:"06", title:"محاضرة 6 عند الدكتور: الإعداد والطاقة (Configuration & Power)", file:"files/it-essentials/06-configuration-and-power.pdf", meta:"محاضرة · PDF"},
      {n:"07", title:"محاضرة 13 عند الدكتور: الشبكات (Networking)", file:"files/it-essentials/13-networking.pdf", meta:"محاضرة · PDF"}
    ],
    extra: [
      {title:"IT وغير IT", file:"files/it-essentials/it-and-non-it.pdf", meta:"مرجع · PDF"},
      {title:"بنك أسئلة اختيار من متعدد — شابتر 1 إلى 4", file:"files/it-essentials/mcq-exam-bank-ch1-4.pdf", meta:"تدريب · PDF"}
    ]
  },
  {
    id: "math", name: "الرياضيات", en: "Mathematics for Technicians", code: "MATH",
    accent: "#B07BFF", icon: "sigma", keywords: "matrices matrix determinant مصفوفات محددات تفاضل تكامل limits derivatives",
    blurb: "التعبيرات والحدود، المعادلات التربيعية، والمتجهات وتطبيقاتها.",
    lectures: [
      {n:"01", title:"التعبيرات والحدود والرموز التجميعية", file:"files/mathematics/01-lecture-1.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"المحاضرة الثانية", file:"files/mathematics/02-lecture-2.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"المعادلات التربيعية", file:"files/mathematics/03-quadratic-equations.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"المتجهات وتطبيقاتها", file:"files/mathematics/04-vectors.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"أسبوع 2 — أوراق عمل", file:"files/mathematics/week-2.pdf", meta:"تمارين · PDF"},
      {n:"06", title:"تمارين إضافية", file:"files/mathematics/exercises.pdf", meta:"تمارين · PDF"},
      {n:"07", title:"محاضرة 7 عند الدكتور: المصفوفات (الجزء 3) — حل الأنظمة بالمقلوب", file:"files/mathematics/07-matrices-part-3.pdf", meta:"محاضرة · PDF"},
      {n:"08", title:"محاضرة 8 عند الدكتور: المصفوفات (الجزء 4) — حل الأنظمة", file:"files/mathematics/08-matrices-part-4.pdf", meta:"محاضرة · PDF"},
      {n:"09", title:"محاضرة 9 عند الدكتور: الأعداد الحقيقية والمركبة", file:"files/mathematics/09-lecture-9.pdf", meta:"محاضرة · PDF"},

    ],
    extra: []
  },
  {
    id: "english", name: "الإنجليزي والصيني", en: "English & Chinese", code: "LANG",
    accent: "#FF6B9A", icon: "globe",
    blurb: "الأزمنة، القراءة والاستماع، الملكية، ونطق الكلمات.",
    lectures: [
      {n:"01", title:"الأزمنة الحاضرة (Present Tenses)", file:"files/english-chinese/present-tenses.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"القراءة والاستماع والأزمنة الماضية", file:"files/english-chinese/reading-listening-past-tenses.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"الملكية (Possessive)", file:"files/english-chinese/possessive.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"نطق الكلمات (Word Stress)", file:"files/english-chinese/word-stress.docx", meta:"سكشن · DOCX"},
      {n:"05", title:"تكوين السؤال (Question Formation)", file:"files/english-chinese/question-formation.docx", meta:"سكشن · DOCX"},

    ],
    extra: []
  },
  {
    id: "ppcs", name: "المهارات المهنية والتواصل", en: "Professional Practice & Communication", code: "PPCS",
    accent: "#4FD1E0", icon: "chat",
    blurb: "مهارات التوظيف، دورة التواصل، اتجاهات التواصل في المؤسسة، والعمل الجماعي.",
    lectures: [
      {n:"01", title:"مهارات التوظيف (Employability Skills)", file:"files/ppcs/01-employability-skills.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"دورة التواصل (Communication Cycle)", file:"files/ppcs/02-communication-cycle.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"اتجاهات التواصل في المؤسسة", file:"files/ppcs/03-communication-flow.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"العمل الجماعي والتعاون", file:"files/ppcs/04-teamwork.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"ملخص الميدتيرم", file:"files/ppcs/ppcs-midterm-summary.pdf", meta:"مراجعة · PDF"}
    ],
    extra: []
  }
];

/* مواعيد الأسبوع — من جروب الدفعة على واتساب وإعلانات الكلاس روم */
const UPDATED = "2026-12-17";

const DEADLINES = [
  {date:"2026-12-19", time:"09:00", type:"quiz", subject:"data", title:"كويز أساسيات البيانات (AID125)", lectures:["01","02","03","04","05","06","07","08"], note:"شامل المنهج كله مع م. إبراهيم — اختيار من متعدد + حسابات + كود + Case Study", updated:"2026-12-17", source:"إعلان الكلاس روم (13 ديسمبر) + جروب الدفعة"},
  {date:"2026-12-19", time:"", type:"due", subject:"ppcs", title:"تسليم ومناقشة أسايمنت Communication", note:"آخر محاضرة: Creative Thinking & Problem Solving — والمناقشة يوم السبت", updated:"2026-12-17", source:"جروب الدفعة — Weekly tasks"},
  {date:"2026-12-20", time:"", type:"exam", subject:"math", title:"امتحان الرياضيات", lectures:["07","08","09"], note:"من المحاضرة الخامسة (Matrices) لحد آخر محاضرة", updated:"2026-12-17", source:"جروب الدفعة — Weekly tasks"},
  {date:"2026-12-21", time:"", type:"exam", subject:"it", title:"امتحان IT Essentials", lectures:["05","07"], note:"المحاضرة 5 + 13 + آخر محاضرة اتأخذت", updated:"2026-12-17", source:"جروب الدفعة — Weekly tasks"},
  {date:"2026-12-21", time:"", type:"exam", subject:"english", title:"امتحان الإنجليزي", note:"كل اللي بعد الميدتيرم + الجرامر", updated:"2026-12-17", source:"جروب الدفعة — Weekly tasks"},
  {date:"2026-12-22", time:"", type:"disc", subject:"programming", title:"مناقشة مشروع البرمجة", note:"ورق مطبوع: الأسايمنت + شيت الملاحظات + الإجابات، واللابتوب شغال والكود جاهز", updated:"2026-12-17", source:"إعلان الكلاس روم (6 ديسمبر) + جروب الدفعة"}
];

/* ملفات المراجعة السريعة */
const REVIEW = [
  {title:"إجابات أسئلة AID125", sub:"أساسيات البيانات", file:"files/review/aid125-questions-and-answers.pdf", meta:"PDF"},
  {title:"شيت ملاحظات المادة", sub:"أساسيات البيانات", file:"files/review/data-fundamentals-observation-sheet.pdf", meta:"PDF"},
  {title:"كبسولة تقفيل IT Essentials (شابتر 1–4)", sub:"أساسيات تكنولوجيا المعلومات", file:"files/review/it-essentials-capsule-ch1-4.pdf", meta:"PDF"},
  {title:"ملخص الميدتيرم", sub:"الرياضيات", file:"files/review/math-midterm-summary.pdf", meta:"PDF"},
  {title:"بنك أسئلة الرياضيات", sub:"الرياضيات", file:"files/review/math-question-bank.pdf", meta:"PDF"},
  {title:"شيت فك الأقواس والتحليل", sub:"الرياضيات", file:"files/review/expanding-and-factoring-sheet.pdf", meta:"PDF"}
];

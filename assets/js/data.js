/* ===== بيانات المنصة — عدّلها من صفحة الإدارة أو من هنا مباشرة ===== */
const SITE = {
  name: "ذاكرلي شكراً",
  sub: "الذكاء الاصطناعي وتكنولوجيا البيانات · NCTU",
  batch: "دفعة 2026 / 2027",
  tagline: "كل المحاضرات، الاختبارات، والمواعيد في مكان واحد.",
  slogan: "عشان تدخل اللجنة تقول أنا شوفت ده قبل كده"
};

const SUBJECTS = [
  {
    id: "programming", name: "Programming", en: "Programming I (Python)", code: "FAC112",
    accent: "#5B8CFF", icon: "code", keywords: "python loop list function file programming برمجة قوائم دوال ملفات خوارزمية",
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
      {title:"خطة المادة كاملة", file:"files/programming/course-plan.pdf", meta:"مرجع · PDF"},
      {title:"سكشن ١ — حل المشكلات والخوارزميات", file:"files/programming/section-1.pdf", meta:"سكشن · PDF"},
      {title:"سكشن ٣ — أنواع البيانات والمعاملات", file:"files/programming/section-3.pdf", meta:"سكشن · PDF"},
      {title:"سكشن ٤ — الجمل الشرطية", file:"files/programming/section-4.pdf", meta:"سكشن · PDF"},
      {title:"سكشن ٥ — الحلقات وبنى التحكم", file:"files/programming/section-5.pdf", meta:"سكشن · PDF"},
      {title:"سكشن ٦ — الدوال والبرمجة المعيارية", file:"files/programming/section-6.pdf", meta:"سكشن · PDF"},
      {title:"سكشن ٧ — التعامل مع الملفات", file:"files/programming/section-7.pdf", meta:"سكشن · PDF"},
      {title:"كويز ١", file:"files/programming/quiz-1.pdf", meta:"كويز · PDF"},
      {title:"كويز ٢", file:"files/programming/quiz-2.pdf", meta:"كويز · PDF"},
      {title:"كويز ٣", file:"files/programming/quiz-3.pdf", meta:"كويز · PDF"},
      {title:"كويز ٤", file:"files/programming/quiz-4.pdf", meta:"كويز · PDF"}
    ]
  },
  {
    id: "data", name: "Data Fundamental", en: "Data Fundamentals", code: "AID125",
    accent: "#22C39B", icon: "database", keywords: "pandas csv json cleaning preprocessing excel data fundamentals داتا بيانات تنظيف",
    blurb: "البيانات من أول ما بتتجمع لحد ما تتنضّف وتتحوّل لتحليل وقرار.",
    lectures: [
      {n:"01", title:"مقدمة في البيانات ودورة حياتها", file:"files/data-fundamentals/01-introduction-to-data-lifecycle.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"أنواع البيانات وصيغها", file:"files/data-fundamentals/02-data-types-and-formats.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"توتوريال: أنواع البيانات وصيغها", file:"files/data-fundamentals/02-tutorial-data-types-and-formats.pdf", meta:"توتوريال · PDF"},
      {n:"04", title:"طرق ومصادر جمع البيانات", file:"files/data-fundamentals/03-data-collection-methods.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"جودة البيانات والمشكلات الشائعة", file:"files/data-fundamentals/04-data-quality-problems.pdf", meta:"محاضرة · PDF"},
      {n:"06", title:"تنظيف البيانات بـ Python و Pandas", file:"files/data-fundamentals/05-data-cleaning.pdf", meta:"محاضرة · PDF"},
      {n:"06b", title:"تحويل البيانات (Data Transformation) — محاضرة ٦", file:"files/data-fundamentals/lecture-06-transformation.pdf", meta:"محاضرة · PDF"},
      {n:"07", title:"تجهيز البيانات للتحليل وتعلّم الآلة", file:"files/data-fundamentals/07-data-preprocessing.pdf", meta:"محاضرة · PDF"},
      {n:"08", title:"لابل 1: دورة حياة البيانات على بيانات خام", file:"files/data-fundamentals/lab-01-data-lifecycle.pdf", meta:"لاب · PDF"}
    ],
    extra: [
      {title:"خطة المادة كاملة", file:"files/data-fundamentals/course-plan.pdf", meta:"مرجع · PDF"},
      {title:"سكشن 4 — العروض التقديمية", file:"files/data-fundamentals/section-04.pdf", meta:"سكشن · PDF"},
      {title:"ملف تدريب: messy_HR_data.csv", file:"files/data-fundamentals/messy-hr-data.csv", meta:"داتا سيت · CSV"},
      {title:"Pandas Cheat Sheet", file:"files/data-fundamentals/pandas-cheat-sheet.pdf", meta:"مرجع سريع · PDF"},
      {title:"Scikit-Learn Cheat Sheet", file:"files/data-fundamentals/sklearn-cheat-sheet.pdf", meta:"مرجع سريع · PDF"},
      {title:"ملخص المادة (data.pdf)", file:"files/data-fundamentals/data-summary.pdf", meta:"ملخص · PDF"},
      {title:"كويز محاضرة ٢", file:"files/data-fundamentals/quiz-2.pdf", meta:"كويز · PDF"},
      {title:"كويز محاضرة ٣", file:"files/data-fundamentals/quiz-3.pdf", meta:"كويز · PDF"}
    ]
  },
  {
    id: "it", name: "IT Essential", en: "IT Essentials", code: "ICT112",
    accent: "#FFA93C", icon: "cpu", keywords: "hardware ram cpu motherboard esd it essentials ict112 هاردوير مكونات شبكات",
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
      {title:"بنك أسئلة اختيار من متعدد — شابتر 1 إلى 4", file:"files/it-essentials/mcq-exam-bank-ch1-4.pdf", meta:"تدريب · PDF"},
      {title:"محاضرة ٣ — IT Essentials (من الدرايف)", file:"files/it-essentials/lecture-03.pdf", meta:"محاضرة · PDF"},
      {title:"محاضرة ٤ — IT Essentials (من الدرايف)", file:"files/it-essentials/lecture-04.pdf", meta:"محاضرة · PDF"},
      {title:"محاضرة ٧ — IT Essentials (من الدرايف)", file:"files/it-essentials/lecture-07.pdf", meta:"محاضرة · PDF"},
      {title:"Assignment 2", file:"files/it-essentials/assignment-2.pdf", meta:"تسليم · PDF"},
      {title:"ملخص التقفيل — ام سماح (موديل أنصر)", file:"files/it-essentials/summary-ansar.pdf", meta:"ملخص · PDF"}
    ]
  },
  {
    id: "math", name: "Mathematics", en: "Mathematics for Technicians", code: "MATH",
    accent: "#B07BFF", icon: "sigma", keywords: "matrices matrix determinant mathematics math رياضيات مصفوفات محددات تفاضل تكامل limits derivatives",
    blurb: "التعبيرات والحدود، المعادلات التربيعية، والمتجهات وتطبيقاتها.",
    lectures: [
      {n:"01", title:"التعبيرات والحدود والرموز التجميعية", file:"files/mathematics/01-lecture-1.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"المحاضرة الثانية", file:"files/mathematics/02-lecture-2.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"المعادلات التربيعية", file:"files/mathematics/03-quadratic-equations.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"المتجهات وتطبيقاتها", file:"files/mathematics/04-vectors.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"أوراق عمل — فك الأقواس والتحليل", file:"files/mathematics/week-2.pdf", meta:"تمارين · PDF"},
      {n:"06", title:"أوراق عمل — المعادلات التربيعية", file:"files/mathematics/exercises.pdf", meta:"تمارين · PDF"},
      {n:"07", title:"محاضرة 7 عند الدكتور: المصفوفات (الجزء 3) — حل الأنظمة بالمقلوب", file:"files/mathematics/07-matrices-part-3.pdf", meta:"محاضرة · PDF"},
      {n:"08", title:"محاضرة 8 عند الدكتور: المصفوفات (الجزء 4) — حل الأنظمة", file:"files/mathematics/08-matrices-part-4.pdf", meta:"محاضرة · PDF"},
      {n:"09", title:"محاضرة 9 عند الدكتور: الأعداد الحقيقية والمركبة", file:"files/mathematics/09-lecture-9.pdf", meta:"محاضرة · PDF"},
      {n:"10", title:"المصفوفات (١) — Lec 5 Matrices", file:"files/mathematics/lec-05-matrices.pdf", meta:"محاضرة · PDF"},
      {n:"11", title:"المصفوفات (٢) — Lec 6 Matrices Part 2", file:"files/mathematics/lec-06-matrices-2.pdf", meta:"محاضرة · PDF"}
    ],
    extra: [
      {title:"حل المصفوفات خطوة بخطوة (Solving Matrix)", file:"files/mathematics/solving-matrix.pdf", meta:"مراجعة · PDF"},
      {title:"ملخص المصفوفات — د. خالد الشرقاوي", file:"files/mathematics/matrices-summary.pdf", meta:"ملخص · PDF"},
      {title:"ورقة تمارين المصفوفات", file:"files/mathematics/matrices-task.pdf", meta:"تمارين · PDF"},
      {title:"ملخص الرياضيات الكامل", file:"files/mathematics/math-summary.pdf", meta:"ملخص · PDF"}
    ]
  },
  {
    id: "english", name: "Technical English", en: "English & Chinese", code: "LANG",
    accent: "#FF6B9A", icon: "globe",
    blurb: "الأزمنة، القراءة والاستماع، الملكية، ونطق الكلمات.",
    keywords: "english technical english chinese grammar tenses pronunciation إنجليزي صيني قواعد نطق",
    lectures: [
      {n:"01", title:"الأزمنة الحاضرة (Present Tenses)", file:"files/english-chinese/present-tenses.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"القراءة والاستماع والأزمنة الماضية", file:"files/english-chinese/reading-listening-past-tenses.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"الملكية (Possessive)", file:"files/english-chinese/possessive.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"نطق الكلمات والنبر (Word Stress)", file:"files/english-chinese/word-stress.pdf", meta:"سكشن · PDF"},
      {n:"05", title:"تكوين السؤال (Question Formation)", file:"files/english-chinese/question-formation.docx", meta:"سكشن · DOCX"},
      {n:"06", title:"حوارات تدريب الأزمنة (Conversations)", file:"files/english-chinese/conversations.pdf", meta:"تدريب · PDF"},
      {n:"07", title:"الملخص الكامل — جرامر وكلمات ونطق", file:"files/english-chinese/english-summary.pdf", meta:"ملخص · PDF"},
      {n:"08", title:"مراجعة MCQ — IT و Non-IT Software", file:"files/english-chinese/mcq-revision.pdf", meta:"تدريب · PDF"},
      {n:"09", title:"ورقة تدريب ١ (Exercises 1)", file:"files/english-chinese/exercises-1.pdf", meta:"تدريب · PDF"},
      {n:"10", title:"أسبوع ١ — ورقة عمل", file:"files/english-chinese/week-1.pdf", meta:"تدريب · PDF"},
      {n:"11", title:"أسبوع ٢ — ورقة عمل", file:"files/english-chinese/week-2.pdf", meta:"تدريب · PDF"},
      {n:"12", title:"امتحان تجريبي على شكل الفاينل — ٦٠ سؤال", file:"files/english-chinese/mcq-revision.pdf", meta:"امتحان · ٦٠ سؤال"},
      {n:"13", title:"File 1 — الوحدة ١ (Welcome to the class)", file:"files/english-chinese/file-1.pdf", meta:"كتاب المادة · PDF"},
      {n:"14", title:"File 2 — الوحدة ٢", file:"files/english-chinese/file-2.pdf", meta:"كتاب المادة · PDF"},
      {n:"15", title:"Unit 2 (Y1)", file:"files/english-chinese/unit-2.pdf", meta:"كتاب المادة · PDF"}
    ],
    extra: [
      {title:"حروف الجر (Prepositions)", file:"files/english-chinese/prepositions.png", meta:"صورة · PNG"},
      {title:"تكوين السؤال — نسخة PDF", file:"files/english-chinese/question-formation.pdf", meta:"سكشن · PDF"},
      {title:"Task 7", file:"files/english-chinese/task-7.png", meta:"تسليم · PNG"},
      {title:"Task 8", file:"files/english-chinese/task-8.png", meta:"تسليم · PNG"},
      {title:"نطق الكلمات — نسخة DOCX", file:"files/english-chinese/word-stress.docx", meta:"سكشن · DOCX"},
      {title:"File 3 — الوحدة ٣ (Fasten your seat belts)", file:"files/english-chinese/file-3.pdf", meta:"كتاب المادة · PDF"}
    ]
  },
  {
    id: "ppcs", name: "Professional Practice & Communication", en: "Professional Practice & Communication", code: "PPCS",
    accent: "#4FD1E0", icon: "chat",
    blurb: "مهارات التوظيف، دورة التواصل، اتجاهات التواصل في المؤسسة، والعمل الجماعي.",
    keywords: "pp&c ppc ppcs professional practice communication employability teamwork مهارات مهنية تواصل عمل جماعي",
    lectures: [
      {n:"01", title:"مهارات التوظيف (Employability Skills)", file:"files/ppcs/01-employability-skills.pdf", meta:"محاضرة · PDF"},
      {n:"02", title:"دورة التواصل (Communication Cycle)", file:"files/ppcs/02-communication-cycle.pdf", meta:"محاضرة · PDF"},
      {n:"03", title:"اتجاهات التواصل في المؤسسة", file:"files/ppcs/03-communication-flow.pdf", meta:"محاضرة · PDF"},
      {n:"04", title:"العمل الجماعي والتعاون", file:"files/ppcs/04-teamwork.pdf", meta:"محاضرة · PDF"},
      {n:"05", title:"محاضرة ٥ (Lec 5 — 12 Dec)", file:"files/ppcs/lec-5.pdf", meta:"محاضرة · PDF"},
      {n:"06", title:"ملخص الميدتيرم", file:"files/ppcs/ppcs-midterm-summary.pdf", meta:"مراجعة · PDF"}
    ],
    extra: [
      {title:"ملخص مهارات التواصل (Communication Skills)", file:"files/ppcs/communication-skills-summary.pdf", meta:"ملخص · PDF"},
      {title:"Assignment 1 (LO1)", file:"files/ppcs/assignment-1.pdf", meta:"تسليم · PDF"},
      {title:"Assignment 2 (LO2)", file:"files/ppcs/assignment-2.pdf", meta:"تسليم · PDF"}
    ]
  }
];

/* جدول الفاينلز — من جدول الدفعة */
const UPDATED = "2026-12-30";

const DEADLINES = [
  {date:"2027-01-02", time:"10:00", end:"12:00", room:"A(102)", type:"exam", subject:"english", title:"Technical English I", note:"", source:"جدول الفاينلز — الدفعة"},
  {date:"2027-01-04", time:"10:00", end:"12:00", room:"A(102)", type:"exam", subject:"programming", title:"Programming", note:"", source:"جدول الفاينلز — الدفعة"},
  {date:"2027-01-09", time:"10:00", end:"12:00", room:"A(102)", type:"exam", subject:"it", title:"Intro. to Computing Systems", note:"", source:"جدول الفاينلز — الدفعة"},
  {date:"2027-01-12", time:"13:00", end:"15:00", room:"C(204)", type:"exam", subject:"math", title:"Technical Mathematics I", note:"", source:"جدول الفاينلز — الدفعة"},
  {date:"2027-01-14", time:"13:00", end:"15:00", room:"C(204)", type:"exam", subject:"data", title:"Data Fundamentals", note:"", source:"جدول الفاينلز — الدفعة"},
  {date:"2027-01-17", time:"13:00", end:"15:00", room:"C(204)", type:"exam", subject:"ppcs", title:"Professional Practice & Communication", note:"", source:"جدول الفاينلز — الدفعة"}
];

/* ملفات المراجعة السريعة */
const REVIEW = [
  {title:"إجابات أسئلة AID125", sid:"data", sub:"Data Fundamental", file:"files/review/aid125-questions-and-answers.pdf", meta:"PDF"},
  {title:"شيت ملاحظات المادة", sid:"data", sub:"Data Fundamental", file:"files/review/data-fundamentals-observation-sheet.pdf", meta:"PDF"},
  {title:"كبسولة تقفيل IT Essentials (شابتر 1–4)", sid:"it", sub:"IT Essential", file:"files/review/it-essentials-capsule-ch1-4.pdf", meta:"PDF"},
  {title:"ملخص الميدتيرم", sid:"math", sub:"Mathematics", file:"files/review/math-midterm-summary.pdf", meta:"PDF"},
  {title:"بنك أسئلة الرياضيات", sid:"math", sub:"Mathematics", file:"files/review/math-question-bank.pdf", meta:"PDF"},
  {title:"شيت فك الأقواس والتحليل", sid:"math", sub:"Mathematics", file:"files/review/expanding-and-factoring-sheet.pdf", meta:"PDF"}
];



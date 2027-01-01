/* ===== دروس الإنجليزي ٠٩–١٥ ===== */
window.EN = window.EN || {};

EN.lessons = [
  {
    n: "09", title: "ورقة تدريب ١ — Academic or Nonacademic + إعادة الصياغة",
    file: "files/english-chinese/exercises-1.pdf", pages: "1–2", source: "official",
    summary_ar: "الورقة دي تمرين على الأسلوب الأكاديمي: تحدد الجملة أكاديمية ولا لأ، وبعدها تعيد صياغة الجمل غير الأكاديمية.",
    summary_en: "Practice sheet: decide whether each sentence is academic or nonacademic, then rewrite the nonacademic ones.",
    explain_ar: [
      "المعيار مش «الجملة صح لغويًا ولا لأ» — المعيار: رسمية؟ دقيقة تقنيًا؟ واضحة؟ محددة؟ مختصرة؟ موضوعية؟ متماسكة؟ مناسبة للجمهور؟",
      "أغلب الجمل غير الأكاديمية في الورقة بتقع في واحد من تلات: تعبير مجازي (golden ball, white blanket)، عامية أو صوت شخصي (Dads and moms, we believe)، أو حشو وتكرار."
    ],
    examples: [
      { orig: "The sun is a golden ball.", corr: "The sun is a sphere of hot plasma.", why: "تشبيه مجازي (golden ball) → وصف علمي مباشر." },
      { orig: "We believe that chemical industry covers the business that uses chemical reactions to process raw materials.", corr: "The chemical industry uses chemical reactions to process raw materials.", why: "«We believe» صوت شخصي + تكرار business → صياغة موضوعية مباشرة." },
      { orig: "Dads and moms often have problems with using hi-tech appliances.", corr: "Parents often have difficulty using modern household appliances.", why: "«Dads and moms» عامية → parents؛ و«hi-tech» غير دقيقة → modern." }
    ],
    answers: [
      "١) غير أكاديمي — «We believe» + حشو. → The chemical industry uses chemical reactions to process raw materials.",
      "٢) أكاديمي — تعریف مباشر وسبب ونتيجة.",
      "٣) غير أكاديمي — الجملتين مش مترابطتين (coherence) و«primary source» مطلقة. → Tyres are a major source of recyclable rubber. Fiber-optic cables contain optical fibres that carry light.",
      "٤) غير أكاديمي — حشو: «powered and provided with energy» نفس المعنى. → It is powered by a large cable.",
      "٥) غير أكاديمي — «Dads and moms» و«hi-tech». → Parents often have difficulty using modern household appliances.",
      "٦) غير أكاديمي — «haven't been known in the 90s of the previous century» ركيكة. → Smartphones were not widely available in the 1990s.",
      "٧) غير أكاديمي — «A few years ago» و«they» غامضة. → Women were granted the right to vote in [year].",
      "٨) غير أكاديمي — «Regrettably» انفعال. → Inflation in Russia increased poverty.",
      "٩) أكاديمي — تعريف دقيق بمصطلحات.",
      "١٠) غير أكاديمي — خطأ في التعريف وزيادة فاصلة. → Artificial intelligence (AI) is intelligence demonstrated by machines.",
      "١١) غير أكاديمي — «Electrons industry» مصطلح غلط. → The electronics industry emerged in the 20th century.",
      "١٢) أكاديمي — معلومة محددة بمصدر وتاريخ.",
      "١٣) أكاديمي — تعريف فيزيائي دقيق.",
      "١٤) غير أكاديمي — «We think». → The resistance of a conductor depends on its material and dimensions.",
      "١٥) غير أكاديمي — تشبيه. → The sun is a sphere of hot plasma."
    ],
    answers_note: "الإجابات دي مقترحة من إعدادنا على قواعد المحاضرة (الورقة نفسها مفيهاش مفتاح إجابة) — يعني practice مش official.",
    words: [["academic","/ˌækəˈdemɪk/","أكاديمي"],["nonacademic","/ˌnɒnækəˈdemɪk/","غير أكاديمي"],["coherent","/kəʊˈhɪərənt/","متماسك"],["redundancy","/rɪˈdʌndənsi/","حشو"]],
    quiz: [
      { q: "«Snow is a white blanket.» is nonacademic because…", o: ["it is a metaphor", "it is too short", "it has a spelling error"], a: 0, w: "التشبيه (blanket) تعبير مجازي." },
      { q: "Best academic rewrite of «We think recycling is important»:", o: ["Recycling is important.", "We really think recycling matters.", "Everybody knows recycling is important."], a: 0, w: "شيل الصوت الشخصي وخلي الجملة موضوعية." }
    ]
  },
  {
    n: "10", title: "أسبوع ١ — مقدمة في الكتابة الأكاديمية (١–٥)",
    file: "files/english-chinese/week-1.pdf", pages: "1–2", source: "official",
    summary_ar: "تعريف الكتابة الأكاديمية وأهميتها، وأول خمس خصائص: Formal، Technically Accurate، Clear، Precise، Brief.",
    summary_en: "Definition and importance of academic writing, plus the first five characteristics.",
    explain_ar: [
      "الكتابة الأكاديمية هي الأسلوب الرسمي المستخدم في الجامعات — اللي بيكتبه الطالب والباحث.",
      "الخصائص مش نصائح جمالية؛ كل خاصية ليها علامة بتظهر في الامتحان: سؤال، مثل شعبي، اختصار can't، كلمة عامية = مش Formal. مصطلح غلط = مش Accurate. جملة طويلة بلف ودوران = مش Brief."
    ],
    examples: [
      { orig: "Doctors can't exactly specify…", corr: "Doctors cannot precisely specify…", why: "الاختصار can't مش Formal." },
      { orig: "A bad workman always blames his tools.", corr: "—", why: "مثل شعبي = ممنوع في الأكاديمي." },
      { orig: "Snow is a white blanket.", corr: "Snow is white.", why: "مجازي = مش Clear بالمعنى الأكاديمي." },
      { orig: "They repeated the experiment again.", corr: "They repeated the experiment.", why: "حشو = مش Brief." }
    ],
    answers: [],
    words: [["formal","/ˈfɔːml/","رسمي"],["precise","/prɪˈsaɪs/","محدد بدقة"],["concise","/kənˈsaɪs/","موجز"],["accurate","/ˈækjərət/","دقيق"]],
    quiz: [
      { q: "Which is NOT a characteristic of academic writing?", o: ["Metaphorical", "Formal", "Precise", "Brief"], a: 0, w: "المجازي عكس Clear المطلوب." },
      { q: "«It is absolutely essential» is a problem of…", o: ["redundancy", "tense", "spelling"], a: 0, w: "absolutely + essential حشو؛ essential كفاية." }
    ]
  },
  {
    n: "11", title: "أسبوع ٢ — خصائص الأكاديمي (٦–٨)",
    file: "files/english-chinese/week-2.pdf", pages: "1–3", source: "official",
    summary_ar: "تكملة الخصائص: Objective (بدون صوت شخصي)، Coherent (خط منطقي واحد)، Appropriate to purpose (مناسب للجمهور).",
    summary_en: "Objective, Coherent, and Appropriate to purpose.",
    explain_ar: [
      "Objective: ممنوع «I think»، «We believe»، «Surprisingly» — التعبير عن الانفعال أو الرأي الشخصي.",
      "Coherent: كل جملة ليها علاقة باللي قبلها. مثال في الملف: «Mechanics is a branch of Physics… If steel is galvanized…» — الجملتين ملهمش علاقة ببعض.",
      "Appropriate: نفس المحتوى بيتغير حسب الجمهور — «like giving a computer a magic brain» مش مناسب لمقال أكاديمي."
    ],
    examples: [
      { orig: "I think that electromigration…", corr: "Electromigration is the migration of…", why: "Objective: شيل «I think»." },
      { orig: "AI tools save time. Software is divided into IT and non-IT.", corr: "AI tools save time. They also…", why: "Coherent: الجملتين مش على نفس الخط." },
      { orig: "AI is like giving a computer a magic brain.", corr: "AI enables computers to perform tasks that require human intelligence.", why: "Appropriate: وصف علمي بدل صورة مجازية." }
    ],
    answers: [],
    words: [["objective","/əbˈdʒektɪv/","موضوعي"],["appropriate","/əˈprəʊpriət/","مناسب"],["argument","/ˈɑːɡjumənt/","حجة/فكرة"]],
    quiz: [
      { q: "«We believe that metals were collected…» violates which characteristic?", o: ["Objective", "Brief", "Precise"], a: 0, w: "الصوت الشخصي (we believe) يخالف الموضوعية." },
      { q: "A paragraph that jumps between unrelated ideas lacks…", o: ["coherence", "formality", "accuracy"], a: 0, w: "Coherence = خط منطقي واحد." }
    ]
  },
  {
    n: "12", title: "امتحان تجريبي — ٦٠ سؤال MCQ",
    file: "files/english-chinese/mcq-revision.pdf", pages: "1–6", source: "official",
    summary_ar: "بنك أسئلة المراجعة اللي الحصة اتدربت عليه: IT/Non-IT، AI، البيانات، والضمائر.",
    summary_en: "The revision question bank used in class.",
    explain_ar: [
      "ده نفس مصدر الأسئلة اللي في صفحة «آخر محاضرة» (١٥ سؤال). في الصفحة هنا بتلاقي البنك كامل للتجريب.",
      "الأسئلة بتختبر معنى الكلمة من السياق، مرجع الضمير، والاستنتاج — مش حفظ."
    ],
    examples: [],
    answers: [],
    words: [["revision","/rɪˈvɪʒn/","مراجعة"],["multiple choice","/ˈmʌltɪpl tʃɔɪs/","اختيار من متعدد"]],
    quiz: [],
    link: "last-lecture-en.html#enExam"
  },
  {
    n: "13", title: "File 1 — الوحدة ١ (كتاب المادة)", file: "files/english-chinese/file-1.pdf", pages: "1–11", source: "need",
    summary_ar: "الملف سكانر (صور) والنص مش قابل للاستخراج، فالشرح محتاج إدخال من الكتاب.",
    summary_en: "Scanned PDF — text not extractable.",
    explain_ar: ["الملف موجود ومفتوح من صفحة المادة، لكن محتواه صور. أي شرح هنا لازم يكتب من الكتاب نفسه — مفيش محتوى مخترع."],
    examples: [], answers: [], words: [], quiz: []
  },
  {
    n: "14", title: "File 2 — الوحدة ٢ (كتاب المادة)", file: "files/english-chinese/file-2.pdf", pages: "1–10", source: "need",
    summary_ar: "سكانر — نفس الحالة: محتاج إدخال يدوي من الكتاب.",
    summary_en: "Scanned PDF — text not extractable.",
    explain_ar: ["الوحدة ٢ في الكتاب سكانر، فمفيش شرح مستخرج. لو أحمد باعت صور واضحة أو نص، تتحول لصفحة كاملة."],
    examples: [], answers: [], words: [], quiz: []
  },
  {
    n: "15", title: "Unit 2 (Y1)", file: "files/english-chinese/unit-2.pdf", pages: "1–13", source: "need",
    summary_ar: "سكانر — محتاج إدخال يدوي.",
    summary_en: "Scanned PDF — text not extractable.",
    explain_ar: ["نفس حالة File 2. مفيش محتوى منسوب للملف."],
    examples: [], answers: [], words: [], quiz: []
  }
];

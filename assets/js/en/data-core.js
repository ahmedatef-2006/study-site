/* ===== قسم الإنجليزي — البيانات الأساسية ===== */
window.EN = window.EN || {};

/* نوع المصدر لكل عنصر:
   official = مؤكد من محاضرة/مستند المادة مع رقم صفحة أو توقيت
   practice = تدريب أصلي من إعدادنا على نفس النمط
   need     = ناقص مستني المصدر الأصلي (ممنوع نخترع وننسبه للمحاضرة) */

EN.meta = {
  title: "آخر محاضرة إنجليزي — مراجعة الفاينل",
  examDate: "السبت 2 يناير 2027 — 10:00 ص · قاعة A(102)",
  dateNote: "ده الموعد الرسمي في جدول الفاينلز. في الحصة المدرّسة قالت «الاثنين» — ده تعارض مسجّل هنا للتنبيه، والرسمي هو السبت. راجع الجدول قبل ما تتحرك.",
  version: "الإصدار 2 — آخر تحديث 1 يناير 2027",
  total: 60,
  parts: [
    { name: "المحاضرات", marks: 40, detail: "قراءة ٢٠ + صح/غلط ٢٠" },
    { name: "السكشن (د. فاطمة)", marks: 20, detail: "منهج السكشن — مش محتاج تدريب جديد" }
  ],
  format: [
    { k: "درجات المحاضرات", v: "٤٠ درجة = ٢٠ قراءة + ٢٠ صح/غلط (مش ٤٠ محاضرة)" },
    { k: "طريقة الإجابة", v: "اختيار من متعدد A/B/C/D على ورقة إجابة منفصلة" },
    { k: "صح/غلط", v: "برضه باختيارات A/B/C/D — مش مطلوب تصحّح الخطأ" },
    { k: "المهارات", v: "معنى الكلمة من السياق، مرجع الضمير، الأسلوب الأكاديمي، الفهم والاستنتاج" },
    { k: "إعدادات المحاكاة", v: "٦٠ سؤالًا و٦٠ دقيقة إعدادات تدريبية من عندنا — مش مؤكدة من المصدر الرسمي" }
  ],
  videos: [
    { t: "الجزء الأول — مراجعة تمرين الكتابة (٣٧:٤٠)", u: "https://drive.google.com/file/d/149c4l_cT3jImpy52TTQCLrevCijvqUJ3/view", len: "37:40" },
    { t: "الجزء التاني — تدريب على نمط الفاينل (٤٢:٠٢)", u: "https://drive.google.com/file/d/1EnshG2jkWwheqsPCzG7M-i-IWk0Qjkrc/view", len: "42:02" }
  ]
};

EN.points = [
  { t: "الدرجة ٦٠ = ٤٠ محاضرات + ٢٠ سكشن", d: "الأربعين: قراءة ٢٠ + صح/غلط ٢٠.", s: "official" },
  { t: "القراءة: قطعة + أسئلة عليها", d: "ممكن ييجي «الكلمة اللي تحتها خط معناها إيه» — بنحلها من السياق مش من الحفظ.", s: "official" },
  { t: "مرجع الضمير (Reference)", d: "«The word their refers to…» — بترجع للاسم اللي قبله اللي بيحل محله، مش لمعلوماتك العامة.", s: "official" },
  { t: "أكاديمي مقابل غير أكاديمي", d: "التعبير المجازي («double-edged sword») والحشو («repeated … again») مش أكاديمي.", s: "official" },
  { t: "IT مقابل Non-IT", d: "أنظمة التشغيل (Windows/Linux) = IT، وبرامج الاستخدام العادي (Word/Excel/Photoshop) = غير IT — والتصنيف بيرجع لسياق المقرر.", s: "official" },
  { t: "hypothetical", d: "مفترض/متخيل مش مثبت — عكس based on experiments.", s: "official" },
  { t: "General AI = AGI", d: "مهام ذهنية مختلفة زي الإنسان. Superintelligent AI لسه مش مستخدم في الحياة العملية.", s: "official" },
  { t: "مراحل شغل الـAI على البيانات", d: "جمع → معالجة (تنظيم وإزالة أخطاء) → تحليل/تدريب → توقع.", s: "official" },
  { t: "دقة نتائج الـAI", d: "مش بتعتمد على سرعة الكمبيوتر بس — جودة البيانات والموديل أهم.", s: "official" },
  { t: "نصيحة الحصة", d: "أي حاجة واقفة معاك ابعتها للمدرّسة قبل الامتحان؛ الامتحان بيقيس فهمك واستنتاجك مش حفظك.", s: "official" }
];

/* ---------- تصحيح حوار Supervisor و Trainee ----------
   ملاحظة أمانة: نص الحوار الأصلي مش متاح في النسخة المتاحة من المحاضرة.
   الجمل الأصلية هنا نسخ تدريبية على نفس نقاط الخطأ المؤكدة (practice). */
EN.dialogue = [
  {
    id: "d1",
    orig: "Supervisor: Please explain me the report.",
    corr: "Supervisor: Please explain the report to me.",
    reason: "explain مابتديش مفعولين زي give. الصيغة الصح explain something to someone.",
    rule: "<b>explain / describe / suggest + something + to + someone</b> — not double object.",
    example: "She explained the process to the new trainee.",
    skill: "Grammar",
    drill: {
      q: "Which sentence is correct?",
      o: ["He explained me the rule.", "He explained the rule to me.", "He explained to the rule me.", "He explained me to the rule."],
      a: 1,
      w: "explain + المفعول (the rule) + to + الشخص."
    },
    source: "practice"
  },
  {
    id: "d2",
    orig: "Trainee: I am working here since two months.",
    corr: "Trainee: I have been working here for two months.",
    reason: "الفعل بدأ في الماضي ومستمر لحد دلوقتي → present perfect continuous. و«مدة» بتاخد for مش since (since للتوقيت اللي بدأنا منه).",
    rule: "<b>for</b> + length of time (two months) · <b>since</b> + starting point (January).",
    example: "I have worked here for two years / since 2024.",
    skill: "Grammar",
    drill: {
      q: "Choose the correct sentence.",
      o: ["I know him since 2020.", "I have known him since 2020.", "I am knowing him for 2020.", "I knew him for 2020."],
      a: 1,
      w: "since + نقطة بداية، ومع present perfect (have known) مش present simple."
    },
    source: "practice"
  },
  {
    id: "d3",
    orig: "Trainee: The AI is a double-edged sword, so it can help and harm.",
    corr: "Trainee: AI can be both beneficial and harmful.",
    reason: "«double-edged sword» تعبير مجازي (idiom). في الكتابة الأكاديمية بنقولها بشكل مباشر: benefits and risks / beneficial and harmful. ومش بنحط the قبل AI لما نتكلم عنها كمجال بشكل عام.",
    rule: "<b>Avoid idioms in academic writing.</b> Replace figurative language with precise wording.",
    example: "AI presents both opportunities and risks for small businesses.",
    skill: "Academic Writing",
    drill: {
      q: "Which version is more academic?",
      o: ["Social media is a double-edged sword.", "Social media has both advantages and disadvantages.", "Social media is a two-sided coin.", "Social media is a blessing and a curse."],
      a: 1,
      w: "التعبير المباشر (advantages and disadvantages) أكاديمي؛ الباقي مجازي."
    },
    source: "practice"
  },
  {
    id: "d4",
    orig: "Trainee: The team repeated the test again.",
    corr: "Trainee: The team repeated the test.",
    reason: "repeated نفسها معناها «أعاد»، فإضافة again حشو (redundancy).",
    rule: "<b>Redundancy:</b> repeat + again, return back, discuss about, free gift — the second word adds nothing.",
    example: "The team repeated the test. (not: repeated … again)",
    skill: "Academic Writing",
    drill: {
      q: "Which sentence has no redundancy?",
      o: ["They returned back to the lab.", "They repeated the experiment again.", "They discussed the results.", "They discussed about the results."],
      a: 2,
      w: "discussed مش محتاجة about، و return مش محتاجة back، و repeat مش محتاجة again."
    },
    source: "practice"
  },
  {
    id: "d5",
    orig: "Trainee: Windows is an IT software, but Excel is a non-IT software.",
    corr: "Trainee: Windows is IT software, but Excel is non-IT software.",
    reason: "software اسم غير معدود (uncountable) فمش بياخد a. وكمان التصنيف IT/Non-IT بيرجع لسياق المقرر: نظام التشغيل = IT، وبرنامج استخدام عادي = غير IT.",
    rule: "<b>software / information / research</b> = uncountable → no «a», no plural «softwares».",
    example: "Windows is IT software. Word and Excel are non-IT software.",
    skill: "Grammar",
    drill: {
      q: "Choose the correct sentence.",
      o: ["I need a software for editing.", "I need software for editing.", "I need softwares for editing.", "I need an software for editing."],
      a: 1,
      w: "software غير معدود: من غير a ومن غير جمع."
    },
    source: "practice"
  },
  {
    id: "d6",
    orig: "Supervisor: What did you learned from the training?",
    corr: "Supervisor: What did you learn from the training?",
    reason: "مع did الفعل بيرجع للمصدر (base form) — did + learn مش did + learned.",
    rule: "<b>did + base verb</b> — the past is already in «did».",
    example: "What did you learn? / What have you learned so far?",
    skill: "Grammar",
    drill: {
      q: "Which question is correct?",
      o: ["Where did you went?", "Where did you go?", "Where you did go?", "Where did you gone?"],
      a: 1,
      w: "بعد did بنستخدم المصدر: go."
    },
    source: "practice"
  },
  {
    id: "d7",
    orig: "Trainee: I have a question about how do we process the data.",
    corr: "Trainee: I have a question about how we process the data.",
    reason: "«how we process» جملة اسمية (embedded question) — مش بنقلب الفعل والضمير زي السؤال المباشر.",
    rule: "<b>Embedded questions keep statement order:</b> I asked how he worked (not: how did he work).",
    example: "Could you explain how the system works?",
    skill: "Grammar",
    drill: {
      q: "Which sentence is correct?",
      o: ["Tell me where is the lab.", "Tell me where the lab is.", "Tell me where is it the lab.", "Tell me where does the lab is."],
      a: 1,
      w: "السؤال المضمن بيحافظ على ترتيب الجملة العادية: where the lab is."
    },
    source: "practice"
  },
  {
    id: "d8",
    orig: "Trainee: The data was collected by the team's members laptops.",
    corr: "Trainee: The data was collected by the team members on their laptops.",
    reason: "الملكية 's مش بتيجي بعد جمع بـ s في العادة (team members' مش members's)، والجملة كانت ناقصة حرف جر: على أجهزتهم = on their laptops.",
    rule: "<b>Plural possessive:</b> members' (apostrophe after the s). <b>Preposition:</b> collected on a device / by a person.",
    example: "The survey was completed by the students on their phones.",
    skill: "Grammar",
    drill: {
      q: "Choose the correct form.",
      o: ["the students's answers", "the students' answers", "the student's answers all", "the students answers'"],
      a: 1,
      w: "جمع منتهي بـ s → الفاصلة العليا بعد الـ s: students'."
    },
    source: "practice"
  },
  {
    id: "d9",
    orig: "Supervisor: Your report is very good, but it is too much long.",
    corr: "Supervisor: Your report is good, but it is too long.",
    reason: "too بتتعدّل على الصفة مباشرة (too long) مش «too much long». وكمان «very good» في التقارير الأكاديمية بيتحول لتقييم محدد.",
    rule: "<b>too + adjective</b> (too long / too slow). <b>much + comparative</b> (much longer).",
    example: "The report is too long. It is much longer than required.",
    skill: "Grammar",
    drill: {
      q: "Which is correct?",
      o: ["This file is too much big.", "This file is too big.", "This file is much too big much.", "This file is very much big."],
      a: 1,
      w: "too + صفة مباشرة: too big."
    },
    source: "practice"
  },
  {
    id: "d10",
    orig: "Trainee: The results depends on the data quality, which they are important.",
    corr: "Trainee: The results depend on the data quality, which is important.",
    reason: "results جمع → depend من غير s. و«which» بترجع للفكرة/المفرد فالفعل is، وزيادة «they» بعد which غلط.",
    rule: "<b>Subject–verb agreement</b> + <b>relative pronoun</b>: which replaces the noun, so don't repeat the pronoun.",
    example: "The results depend on the data, which is collected daily.",
    skill: "Grammar",
    drill: {
      q: "Choose the correct sentence.",
      o: ["The files, which they are old, need backup.", "The files, which are old, need backup.", "The files which is old need backup.", "The files, that they are old, need backup."],
      a: 1,
      w: "which بتحل محل الاسم، فمفيش they بعدها، والفعل يطابق files (are)."
    },
    source: "practice"
  }
];

/* ---------- قاموس الكلمات + النطق ---------- */
EN.dict = [
  { w: "maintain", ipa: "/meɪnˈteɪn/", ar: "يحافظ على (يشغّلها بشكل سليم)", ex: "IT professionals maintain computer systems.", say: "meɪn-TAYN", s: "official" },
  { w: "monitor", ipa: "/ˈmɒnɪtə(r)/", ar: "يراقب / يتابع", ex: "Tools help administrators monitor the network.", say: "MON-i-tor", s: "official" },
  { w: "accuracy", ipa: "/ˈækjərəsi/", ar: "الدقة", ex: "The accuracy of AI results depends on the data.", say: "AC-cu-ra-cy", s: "official" },
  { w: "hypothetical", ipa: "/ˌhaɪpəˈθetɪkl/", ar: "افتراضي / مفترض (مش مثبت)", ex: "A hypothetical example is imagined, not proven.", say: "hy-po-THET-i-cal", s: "official" },
  { w: "superintelligent", ipa: "/ˌsuːpərɪnˈtelɪdʒənt/", ar: "فائق الذكاء", ex: "Superintelligent AI is not used in real life yet.", say: "su-per-in-TEL-li-gent", s: "official" },
  { w: "interdisciplinary", ipa: "/ˌɪntədɪsəˈplɪnəri/", ar: "متعدد التخصصات", ex: "AI is an interdisciplinary field.", say: "in-ter-dis-ci-PLIN-a-ry", s: "official" },
  { w: "proven", ipa: "/ˈpruːvn/", ar: "مُثبت", ex: "It is supposed, but not proven to exist.", say: "PROO-vn", s: "official" },
  { w: "supposed", ipa: "/səˈpəʊzd/", ar: "مفترض", ex: "It is supposed to happen in the future.", say: "suh-POHZD", s: "official" },
  { w: "processing", ipa: "/ˈprəʊsesɪŋ/", ar: "المعالجة", ex: "Processing data means organizing it and removing errors.", say: "PRO-cess-ing", s: "official" },
  { w: "structured data", ipa: "/ˈstrʌktʃəd ˈdeɪtə/", ar: "بيانات مهيكلة (جداول)", ex: "Spreadsheets are structured data.", say: "STRUK-churd DAY-tuh", s: "official" },
  { w: "unstructured data", ipa: "/ʌnˈstrʌktʃəd ˈdeɪtə/", ar: "بيانات غير مهيكلة (صور/فيديو/صوت)", ex: "Images and videos are unstructured data.", say: "un-STRUK-churd DAY-tuh", s: "official" },
  { w: "detect", ipa: "/dɪˈtekt/", ar: "يكتشف", ex: "AI helps farmers detect plant diseases.", say: "di-TEKT", s: "official" },
  { w: "responsible use", ipa: "/rɪˈspɒnsəbl juːs/", ar: "استخدام مسؤول", ex: "People should use AI responsibly.", say: "ri-SPON-si-bl YOOS", s: "official" },
  { w: "operating system", ipa: "/ˈɒpəreɪtɪŋ ˈsɪstəm/", ar: "نظام التشغيل", ex: "Linux is an operating system.", say: "OP-uh-ray-ting SIS-tum", s: "official" },
  { w: "redundancy", ipa: "/rɪˈdʌndənsi/", ar: "حشو / تكرار زايد", ex: "«repeated again» is a redundancy.", say: "ri-DUN-dun-see", s: "practice" },
  { w: "reference", ipa: "/ˈrefrəns/", ar: "مرجع / إحالة", ex: "The pronoun «their» refers to AI systems.", say: "REF-runce", s: "practice" },
  { w: "inference", ipa: "/ˈɪnfərəns/", ar: "استنتاج", ex: "An inference question asks what the passage suggests.", say: "IN-fur-ence", s: "practice" },
  { w: "beneficial", ipa: "/ˌbenɪˈfɪʃl/", ar: "مفيد", ex: "AI can be beneficial and harmful.", say: "ben-i-FISH-ul", s: "practice" },
  { w: "figurative", ipa: "/ˈfɪɡərətɪv/", ar: "مجازي", ex: "A figurative expression is not academic.", say: "FIG-ur-a-tive", s: "practice" },
  { w: "coherent", ipa: "/kəʊˈhɪərənt/", ar: "متماسك وواضح", ex: "An academic paragraph must be coherent.", say: "ko-HEER-unt", s: "practice" }
];

/* ---------- مسار المذاكرة: ٤ مستويات ---------- */
EN.path = [
  { id: "p1", t: "المستوى ١ — الكلمات والنطق", d: "قاموس الحصة + IPA + أزرار النطق. اسأل نفسك: الكلمة دي تتنطق إزاي ونبرها فين؟", target: "enDict", skill: "Vocabulary" },
  { id: "p2", t: "المستوى ٢ — القواعد وتصحيح الجمل", d: "حوار Supervisor وTrainee: كل خطأ بسببه وقاعدته الإنجليزية، ومعه سؤال مشابه.", target: "enDialogue", skill: "Grammar" },
  { id: "p3", t: "المستوى ٣ — القراءة والضمائر والاستنتاج", d: "٦ قطع تدريبية بـ٧ أنواع أسئلة، مع إبراز الكلمة أو الضمير المطلوب في القطعة.", target: "enReading", skill: "Reading" },
  { id: "p4", t: "المستوى ٤ — محاكاة الفاينل", d: "امتحان كامل بورقة إجابة ومؤقت، والتفسيرات بتظهر بعد التسليم بس.", target: "enExam", skill: "Reading" }
];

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
    n: "13", title: "File 1 — الوحدة ١: Welcome to the class / One world / What's your email?",
    file: "files/english-chinese/file-1.pdf", pages: "١–١١ (الكتاب ٦–١١ + ١٢٤–١٢٥ + ١٤٨–١٥٠)", source: "official",
    summary_ar: "أول وحدة في كتاب English File Beginner: التعريف بالنفس، فعل be إثباتًا ونفيًا وسؤالًا، الضمائر، الأرقام ٠–١٠٠، أيام الأسبوع، البلدان والجنسيات، صفات الملكية، والحروف الأبجدية ولغة الفصل.",
    summary_en: "English File Beginner File 1: verb be (+ / - / ?), subject pronouns, numbers 0-100, days, countries and nationalities, possessive adjectives, the alphabet and classroom language.",
    explain_ar: [
      "١A «Welcome to the class»: المحادثات كلها تعريف بالنفس — Hi, I'm Matt. What's your name? / Sally. Nice to meet you. / Nice to meet you, too. وفي الأول: I'm Carla. I'm your teacher.",
      "فعل be في الإثبات: I am / You are / He is / She is / It is / We are / They are. والاختصار: I'm, you're, he's, she's, it's, we're, they're — الاختصار معناه حرف ناقص مكانه فاصلة عليا (’m = am).",
      "قاعدة مهمة من الجرامر بانك: ممنوع جملة من غير فاعل — It's a school. مش «Is a school». وI دايمًا capital، وyou للمفرد والجمع، وhe لراجل وshe لست وit لحاجة أو حيوان.",
      "١B «One world»: النفي والسؤال. النفي not بعد الفعل — I'm not Italian / You aren't Brazilian / She isn't Spanish. والسؤال بنقدّم الفعل — Are you Brazilian? Where are you from? (مش «Where you are from?»). والرد القصير: Yes, I am / No, I'm not — وممنوع الاختصار في الرد الموجب: Yes, I am مش Yes, I'm.",
      "١C «What's your email?»: صفات الملكية my, your, his, her, our, their — بتوصف الاسم اللي بعدها ومبتتغيرش مع الجمع: our students مش ours students. وفرق its / it's: it's = it is، وits = ملكية (Its name is English House).",
      "النطق: أصوات الحروف المتحركة — fish /ɪ/ · tree /iː/ · cat /æ/ · egg /e/ · train /eɪ/ · bike /aɪ/. و/ə/ (schwa) أشهر صوت في الإنجليزي زي pasta, Saturday, Britain.",
      "الـ stress: الكلمة الطويلة فيها مقطع واحد مضغوط — goodBYE على التاني، وSOrry وWELcome على الأول.",
      "الأرقام: 0–20 وبعدها 21–100. والفرق بين thirteen وthirty مش في الحروف بس — thirTEEN آخرها طويل وTHIRty آخرها قصير، ونفس الحكاية في fourteen/forty، fifteen/fifty، sixteen/sixty، seventeen/seventy، eighteen/eighty، nineteen/ninety.",
      "الحروف الأبجدية بتتقسم حسب صوت الحرف: /eɪ/ A H J K · /iː/ B C D E G P T V · /e/ F L M N S X Z · /aɪ/ I Y · /əʊ/ O · /uː/ Q U W · /ɑː/ R. والإيميل بيتقري: @ = at، و. = dot.",
      "البلدان والجنسيات: البلد والجنسية بيتكتبوا capital — Egypt/Egyptian · Spain/Spanish · Poland/Polish · Turkey/Turkish · China/Chinese · Japan/Japanese · the Czech Republic/Czech · Switzerland/Swiss. وUK = England + Scotland + Wales + Northern Ireland، والجنسية British.",
      "صفحة ١٥٠ في نفس الملف فيها Classroom language: كلام المدرس (Open your books, please. Go to page 84. Work in pairs. Turn off your phone.) وكلامك انت (Sorry, can you repeat that, please? Can I have a copy, please? How do you spell it? What page is it?)."
    ],
    examples: [
      { orig: "I am Matt.", corr: "I'm Matt.", why: "الاختصار هو الطبيعي في الكلام والكتابة غير الرسمية." },
      { orig: "Is a salsa class.", corr: "It's a salsa class.", why: "لازم subject pronoun قبل الفعل." },
      { orig: "Where you are from?", corr: "Where are you from?", why: "في السؤال be بيتقدم على الفاعل." },
      { orig: "Yes, I'm.", corr: "Yes, I am.", why: "ممنوع الاختصار في الرد الموجب." },
      { orig: "ours students", corr: "our students", why: "صفة الملكية مبتتغيرش مع الجمع." },
      { orig: "It's name is English House.", corr: "Its name is English House.", why: "its ملكية، وit's = it is." },
      { orig: "tuesday", corr: "Tuesday", why: "أيام الأسبوع بتبدأ capital." }
    ],
    answers: [
      "١A–أ) am / is / are: ١ are · ٢ is · ٣ are · ٤ is · ٥ am · ٦ is · ٧ are · ٨ is · ٩ is · ١٠ am.",
      "١A–ب) الاختصار: ١ It's Friday. ٢ They're at school. ٣ I'm very well. ٤ You're in my class.",
      "١A–ج) ضمير + اختصار: ١ He's in room 5. ٢ We're friends. ٣ She's a teacher. ٤ It's in Brighton. ٥ They're in my class.",
      "١B–أ) النفي: ١ I'm not British. ٢ They aren't Brazilian. ٣ It isn't in South America. ٤ You aren't French.",
      "١B–ب) سؤال ورد قصير: ١ Am I in room 10? — Yes, I am. ٢ Is it Spanish? — No, it isn't. ٣ Are they students? — No, they aren't. ٤ Is he from the USA? — Yes, he is. ٥ Are you Mike Bell? — No, I'm not.",
      "١B–ج) الحوار: ١ 's · ٢ Are · ٣ 'm · ٤ 'm · ٥ Are · ٦ 'm · ٧ Is · ٨ isn't · ٩ 's · ١٠ Are · ١١ 'm.",
      "١C–أ) صفة الملكية: ١ Their · ٢ Her · ٣ Our · ٤ its · ٥ your · ٦ His · ٧ My · ٨ your · ٩ Her · ١٠ Our.",
      "١C–ب) الكلمة الصح: ١ Her · ٢ their · ٣ your · ٤ she · ٥ He · ٦ his · ٧ your · ٨ Our · ٩ My · ١٠ She.",
      "ص ٧ — تصنيف الكلمات: food = pasta, pizza, salad, sandwich · technology = computer, email, internet, website · places = airport, hotel, museum, university.",
      "ص ٨ — الأعلام: ١ China · ٢ France · ٣ the Czech Republic · ٤ Russia · ٥ Brazil · ٦ Mexico · ٧ Egypt · ٨ Japan. والجنسيات: Chinese, French, Czech, Russian, Brazilian, Mexican, Egyptian, Japanese.",
      "ص ٨ — أسماء الدول بالإنجليزي: Deutschland = Germany · España = Spain · Eire = Ireland · Polska = Poland · La Suisse = Switzerland · Magyarország = Hungary.",
      "ص ٨ — فرق الضغط: thirTEEN / THIRty · fourTEEN / FORty · fifTEEN / FIFty · sixTEEN / SIXty · sevenTEEN / SEVenty · eighTEEN / EIGHty · nineTEEN / NINEty.",
      "ص ١٠ — الحروف بأصواتها: /eɪ/ A H J K · /iː/ B C D E G P T V · /e/ F L M N S X Z · /aɪ/ I Y · /əʊ/ O · /uː/ Q U W · /ɑː/ R."
    ],
    answers_note: "الإجابات من تمارين الكتاب نفسه (Grammar Bank ص ١٢٥) — مش تخمين، وكل رقم مقابله رقم التمرين في الكتاب.",
    words: [["name","/neɪm/","اسم"],["surname","/ˈsɜːneɪm/","اسم العائلة"],["country","/ˈkʌntri/","بلد"],["nationality","/ˌnæʃəˈnæləti/","جنسية"],["address","/əˈdres/","عنوان"],["email","/ˈiːmeɪl/","بريد إلكتروني"],["weekend","/ˌwiːkˈend/","آخر الأسبوع"],["number","/ˈnʌmbə/","رقم"]],
    quiz: [
      { q: "Where ___ you from?", o: ["are", "is", "am"], a: 0, w: "you بياخد are." },
      { q: "الرد الموجب الصح على Are you Polish?", o: ["Yes, I am.", "Yes, I'm.", "Yes, I are."], a: 0, w: "ممنوع الاختصار في الرد الموجب." },
      { q: "___ name is English House. (ملكية)", o: ["Its", "It's", "It"], a: 0, w: "its ملكية؛ it's = it is." },
      { q: "جنسية Egypt:", o: ["Egyptian", "Egyptish", "Egypti"], a: 0, w: "Egypt → Egyptian." },
      { q: "أنهي جملة صح؟", o: ["She's a teacher.", "Is a teacher.", "She teacher."], a: 0, w: "لازم فاعل + فعل be." }
    ]
  },
  {
    n: "14", title: "File 2 — الوحدة ٢أ و٢ب: Are you tidy or untidy? / Made in America",
    file: "files/english-chinese/file-2.pdf", pages: "١–٤ و٧–١٠ (الكتاب ١٤–١٧ + ١٢٦–١٢٧ + ١٥١–١٥٢)", source: "official",
    summary_ar: "الجزء الأول من الوحدة ٢: المفرد والجمع وa/an، أسماء الحاجات (things)، in/on/under، نطق آخر الكلمة -s/-es، وبعدها الصفات والألوان والأيقونات الأمريكية مع very/really/quite.",
    summary_en: "Unit 2A-2B: singular and plural nouns, a/an, things, in/on/under, final -s/-es; adjectives, colours, modifiers, British vs American English.",
    explain_ar: [
      "٢A «Are you tidy or untidy?» صفحتين صور لغرفتين: واحدة مرتبة (Virginia Woolf) وواحدة مكركبة (Ian Rankin). التمرين إنك تسمّي الحاجات اللي فيها — وده مدخل كلمات الأشياء.",
      "a/an: a قبل صوت ساكن (a pen, a watch, a diary) وan قبل صوت متحرك (an umbrella, an identity card). العبرة بالصوت مش بالحرف — a university لأنها بتتنطق /juː/، وan hour لأن الـ h مش منطوقة.",
      "الجمع المنتظم: +s (books, keys) · +es بعد ch, sh, s, x (watches, boxes) · ساكن + y بتتحول ies (country → countries). والجمع الشاذ: man/men · woman/women · child/children · person/people. والاسم المركب بنجمع الجزء التاني: credit cards مش credits cards.",
      "the: لما الحاجة معروفة أو محددة — Look at the board. Answer the questions.",
      "in / on / under: in جوه (in the wallet) · on فوق وحاجة قاعد عليها (on the notebook) · under تحت (under the desk). وده بالظبط تمرين الصفحة.",
      "نطق آخر الجمع -s/-es: /s/ بعد الأصوات المهموسة (books, lamps, tickets) · /z/ بعد المجهورة (keys, pens, photos) · /ɪz/ بعد ce, ch, ge, se, sh, ss, x (glasses, purses, watches).",
      "٢B «Made in America»: الصفة قبل الاسم (a big house) ومبتاخدش s مع الجمع (big houses مش bigs houses)، وبتيجي كمان بعد be (The computer isn't cheap). والـ modifiers very / really / quite بتيجي قبل الصفة.",
      "ترتيب السؤال بالصفة: Is your teacher Australian? — الفعل قبل الفاعل، والصفة بعد الاسم مش قبله (مش «Is French Louis?»).",
      "أصوات طويلة وقصيرة: fish /ɪ/ وtree /iː/ · cat /æ/ وcar /ɑː/ · clock /ɒ/ وhorse /ɔː/ · bull /ʊ/ وboot /uː/. وتمرين الصفحة إنك تعمل عبارة صفة + اسم بنفس الصوت (a big city).",
      "القراءة: British and American English — the same, but different. العناوين الأربعة: Vocabulary, Spelling, Grammar, Pronunciation. الفروق: ZIP code/postcode · vacation/holiday · cell phone/mobile phone · purse معناها مختلف · colour/color · centre/center · وفي الآخر اللكنة هي اللي بتفرّق."
    ],
    examples: [
      { orig: "It's a umbrella.", corr: "It's an umbrella.", why: "قبل صوت متحرك بنستخدم an." },
      { orig: "a bigs houses", corr: "big houses", why: "الصفة مبتاخدش s مع الجمع." },
      { orig: "It's a house very big.", corr: "It's a very big house.", why: "الصفة قبل الاسم والـ modifier قبلها." },
      { orig: "Is French Louis?", corr: "Is Louis French?", why: "الاسم قبل الصفة في السؤال." },
      { orig: "These questions are very difficults.", corr: "These questions are very difficult.", why: "الصفة مبتجمعش أبدًا." },
      { orig: "credits cards", corr: "credit cards", why: "الاسم المركب بنجمع الجزء التاني بس." },
      { orig: "The glasses are in the notebook.", corr: "The glasses are on the notebook.", why: "on = على السطح، in = جوه." }
    ],
    answers: [
      "٢A–أ) a/an والجمع: ١ a window / windows · ٢ a key / keys · ٣ an identity card / identity cards · ٤ a country / countries · ٥ a watch / watches · ٦ an exercise / exercises · ٧ a person / people · ٨ an email / emails · ٩ a box / boxes · ١٠ a woman / women.",
      "٢A–ب) It's / They're: ١ They're children. ٢ It's a purse. ٣ They're men. ٤ It's an umbrella. ٥ They're sunglasses. ٦ They're scissors. ٧ It's a charger. ٨ They're diaries. ٩ It's a coin. ١٠ It's an egg.",
      "٢B–أ) الجملة الصح: ١ It's a very big house. ٢ Is Louis French? ٣ It's an expensive watch. ٤ Is it an easy exercise? ٥ Is your girlfriend Spanish? ٦ These questions are very difficult. ٧ Are they cheap tickets? ٨ My new glasses are very good.",
      "٢B–ب) ترتيب الكلمات: ١ It's a very hot day. ٢ Is your teacher Australian? ٣ That car isn't very fast. ٤ It's a bad idea. ٥ Are you good students? ٦ English is quite easy. ٧ My brother is really strong. ٨ This is a slow train.",
      "ص ١٥ — in / on / under: ١ The glasses are on the notebook. ٢ The credit cards are in the wallet. ٣ The bag is under the desk.",
      "ص ١٥ — المفرد والجمع: a pen / two pens · an umbrella / two umbrellas · a watch / two watches · a diary / two diaries.",
      "ص ١٦ — الألوان: black, yellow, grey, orange, brown, pink, green, purple, silver, gold. والعلم الأمريكي: red, white, blue.",
      "ص ١٦ — American icons: ١ American football · ٢ New York taxis · ٣ KFC food · ٤ French fries · ٥ the White House · ٦ Levi's jeans · ٧ a hot dog.",
      "ص ١٧ — القراءة T/F: ١ F (نفس اللغة بفروق صغيرة) · ٢ F (postcode ≠ ZIP code) · ٣ T · ٤ F (kilometre هي الـ British spelling) · ٥ T · ٦ F (اللكنة بتفرّق)."
    ],
    answers_note: "إجابات التمارين من الكتاب نفسه (ص ١٢٧ و١٥–١٧) — مش تخمين.",
    words: [["purse","/pɜːs/","محفظة"],["wallet","/ˈwɒlɪt/","محفظة جيب"],["charger","/ˈtʃɑːdʒə/","شاحن"],["scissors","/ˈsɪzəz/","مقص"],["sunglasses","/ˈsʌnɡlɑːsɪz/","نظارة شمس"],["tidy","/ˈtaɪdi/","مرتب"],["untidy","/ʌnˈtaɪdi/","مكركب"],["expensive","/ɪkˈspensɪv/","غالي"],["cheap","/tʃiːp/","رخيص"],["quite","/kwaɪt/","إلى حد ما"]],
    quiz: [
      { q: "It's ___ identity card.", o: ["an", "a", "the"], a: 0, w: "identity بتبدأ بصوت متحرك /aɪ/." },
      { q: "جمع country:", o: ["countries", "countrys", "countryes"], a: 0, w: "ساكن + y بتتحول ies." },
      { q: "الجملة الصح:", o: ["It's a very big house.", "It's a house very big.", "It's a very bigs house."], a: 0, w: "modifier + صفة + اسم." },
      { q: "جمع person:", o: ["people", "persons", "peoples"], a: 0, w: "person → people." },
      { q: "watches آخرها بتتنطق:", o: ["/ɪz/", "/s/", "/z/"], a: 0, w: "بعد ch/sh/s/x/ce/ge بنقول /ɪz/." }
    ]
  },
  {
    n: "15", title: "Unit 2C — Slow down! (الأوامر وLet's + المشاعر + ربط الكلام)",
    file: "files/english-chinese/file-2.pdf", pages: "٥–٦ و٨ (الكتاب ١٨–١٩ و١٢٧) + Classroom language من Unit 2 (Y1) ص ٩ (الكتاب ١٥٠)", source: "official",
    summary_ar: "آخر جزء في الوحدة ٢: الكلام العملي اللي بيتقال في العربية — أوامر (imperatives)، اقتراحات بـLet's، كلمات المشاعر، ربط الكلام في النطق، ولغة الفصل.",
    summary_en: "Unit 2C: imperatives, let's, feelings, linking, and classroom language.",
    explain_ar: [
      "٢C «Slow down!» — قصة ليزا وجون في اسكتلندا مع البيبي Alfie. الحوار كله أوامر واقتراحات: Turn right. / Don't turn left! / Be careful! / Let's stop at a café.",
      "الأمر (imperative) = الفعل في المصدر من غير فاعل: Open the door. Turn right. والنفي: Don't + الفعل — Don't worry. Don't drive fast! وممنوع تقول You be quiet، مفيش pronoun مع الأمر.",
      "عشان تلطّف الأمر تضيف please في الأول أو الآخر: Please sit down. / Open the window, please. وبديل ألطف: Can you + الفعل — Can you open the window?",
      "مع be الصفة بتيجي بعدها: Be careful. Be quiet. والنفي: Don't be frightened.",
      "الاقتراح: Let's + الفعل — Let's go there. Let's stop at a café. والنفي: Let's not + الفعل — Let's not stop now.",
      "المشاعر (١٢ كلمة): angry · bored · cold · frightened · happy · hot · hungry · sad · stressed · thirsty · tired · worried. والقاعدة: be + الصفة — I'm hungry مش I have hungry.",
      "الإشارات (signs) وكل واحدة معناها فعل أمر: turn left · don't smoke here · don't eat or drink here · turn off your phone · don't take photos · don't go in here · don't listen to music here · be careful · cross the road now.",
      "السؤال What's the matter? = مالك؟ والرد بالمشاعر: I'm cold. / I'm tired. / I'm sad.",
      "النطق — linking: لما كلمة تخلص بصوت ساكن واللي بعدها تبدأ بصوت متحرك بيتوصلوا في الكلام: Good_idea بتتنطق كأنها كلمة واحدة. عشان كده الإنجليزي مش بيتقطع كلمة كلمة.",
      "فيديو Have a safe journey! فيه ١٠ نصائح للسفر: أولها Plan your journey، وبعدها شيك على التذاكر، اسمع معلومات الطريق في الراديو، خد كتب وألعاب معاك، اتأكد إن كل الركاب رابطين الحزام، وبعد ساعتين سواقة ريح. (الفراغات الرقمية اللي مش واضحة في السكانر مش هخترعها.)",
      "صفحة ١٥٠ (Classroom language) في نفس الملف: كلام المدرس — Open your books, please. Go to page 84. Do exercise a. Look at the board. Work in pairs. Answer the questions. Listen and repeat. Stand up. Sit down. Turn off your phone. وكلامك انت — Sorry, can you repeat that, please? I don't understand. Can I have a copy, please? How do you spell it? Can you help me, please? What page is it?"
    ],
    examples: [
      { orig: "You be quiet.", corr: "Be quiet.", why: "الأمر من غير فاعل." },
      { orig: "Don't to turn left!", corr: "Don't turn left!", why: "بعد don't الفعل مجرد." },
      { orig: "I have cold.", corr: "I'm cold.", why: "المشاعر بـbe مش have." },
      { orig: "Let's not to stop.", corr: "Let's not stop.", why: "Let's not + الفعل مباشرة." },
      { orig: "Open the window!", corr: "Can you open the window, please?", why: "بديل مؤدب للأمر: Can you + فعل." }
    ],
    answers: [
      "٢C–أ) الأمر: ١ Read a book. ٢ Please don't speak Spanish. ٣ Go to bed. ٤ Don't watch it. ٥ Have a sandwich. ٦ Be careful. ٧ Take an umbrella. ٨ Don't be frightened.",
      "٢C–ب) Let's / Let's not: ١ Let's go. ٢ Let's turn off the TV and go to bed. ٣ Let's do it together. ٤ Let's not take a taxi. ٥ Let's stop and have a coffee. ٦ Let's not go to the cinema. Let's watch a DVD at home.",
      "ص ١٩ — معاني الإشارات ١–٩: ١ turn left · ٢ don't smoke here · ٣ don't eat or drink here · ٤ turn off your phone · ٥ don't take photos · ٦ don't go in here · ٧ don't listen to music here · ٨ be careful · ٩ cross the road now.",
      "ص ١٨ — الجرامر بانك 2C: الأمر = الفعل في المصدر · النفي don't + الفعل · please للتهذيب · be + صفة (Be careful) · ممنوع pronoun مع الأمر · Can you + فعل بديل مؤدب · Let's / Let's not للاقتراح.",
      "ص ١٥٠ — Classroom language: كلام المدرس وكلامك انت مذكورين كاملين في الشرح فوق، والصور ١–٢٢ في الكتاب بيربطوا كل جملة بموقفها."
    ],
    answers_note: "إجابات تمارين الكتاب (ص ١٢٧) ومعاني الإشارات (ص ١٩) من الملف نفسه.",
    words: [["imperative","/ɪmˈperətɪv/","صيغة الأمر"],["worried","/ˈwʌrid/","قلقان"],["frightened","/ˈfraɪtnd/","خايف"],["thirsty","/ˈθɜːsti/","عطشان"],["stressed","/strest/","متوتر"],["careful","/ˈkeəfl/","خد بالك"],["linking","/ˈlɪŋkɪŋ/","ربط الكلام"],["journey","/ˈdʒɜːni/","رحلة"]],
    quiz: [
      { q: "___ quiet, please.", o: ["Be", "You be", "Are"], a: 0, w: "الأمر مع الصفة: Be + صفة." },
      { q: "نفي الأمر الصح:", o: ["Don't worry.", "Not worry.", "No worry."], a: 0, w: "don't + الفعل المجرد." },
      { q: "اقتراح صح:", o: ["Let's stop at a café.", "Let's stopping at a café.", "Let's to stop at a café."], a: 0, w: "Let's + الفعل المجرد." },
      { q: "مالك؟ بالإنجليزي:", o: ["What's the matter?", "What's the wrong?", "What you have?"], a: 0, w: "التعبير الثابت: What's the matter?" },
      { q: "I ___ hungry.", o: ["am", "have", "has"], a: 0, w: "be + صفة المشاعر." }
    ]
  }
];

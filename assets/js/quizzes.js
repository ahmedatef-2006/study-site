/* ===== بنك الأسئلة ===== */
/* المصدر والموضوع لكل سؤال:
   src  = "page"  رقم الصفحة في p (وحدات المحاضرات) · "bank" السؤال تابع لبنك ملف ref · "official" مرجع مؤكد في بنك الإنجليزي · "needs-source" مفيش مصدر
   ref  = الملف المرجعي (أو null)
   topic= مصفوفة مواضيع من قائمة موحّدة لكل مادة. "needs-review" معناها إن الموضوع لسه محتاج تصنيف يدوي
   ملاحظة: مفيش رقم صفحة اتكتب بالتخمين — الصفحة موجودة في p للسؤال الأصلي بس. */
const QUIZZES = {
 "programming": {
  "01": [
   {
    "q": "إيه تعريف الخوارزمية؟",
    "o": [
     "خطوات منطقية محددة ومرتبة لحل مشكلة",
     "أي كود بأي لغة",
     "ملف بيانات",
     "جهاز كمبيوتر"
    ],
    "a": 0,
    "w": "الخوارزمية خطوات واضحة، منتهية، ومنطقية — مش شرط تكون كود.",
    "topic": [
     "خوارزمية"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "أول خطوة في حل مشكلة برمجية؟",
    "o": [
     "كتابة الكود",
     "فهم المشكلة وتحليل المدخلات والمخرجات",
     "تشغيل البرنامج",
     "تسمية المتغيرات"
    ],
    "a": 1,
    "w": "الفهم والتحليل قبل أي كود.",
    "topic": [
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "الـ Flowchart بيستخدم إيه؟",
    "o": [
     "ألوان",
     "أشكال هندسية متفق عليها للخطوات والقرارات",
     "جُمل بايثون",
     "جداول"
    ],
    "a": 1,
    "w": "معيّن للقرار، مستطيل للعملية، متوازي للمدخل/المخرج.",
    "topic": [
     "مخطط انسيابي"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "أي خاصية مش من خصائص الخوارزمية؟",
    "o": [
     "الوضوح",
     "الانتهاء",
     "الغموض",
     "الفاعلية"
    ],
    "a": 2,
    "w": "الغموض عكس المطلوب في أي خوارزمية.",
    "topic": [
     "خوارزمية"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "خطوات الخوارزمية لازم تكون…",
    "o": [
     "واضحة ومحددة ومرتبة",
     "عشوائية",
     "مكتوبة ببايثون بس",
     "طويلة"
    ],
    "a": 0,
    "w": "الوضوح والتحديد والترتيب من خصائص الخوارزمية.",
    "topic": [
     "خوارزمية"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "الـ Pseudocode بيشبه إيه؟",
    "o": [
     "كود مبسّط بلغة قريبة من الإنسان",
     "رسم بياني",
     "ملف إكسل",
     "كود بايثون جاهز"
    ],
    "a": 0,
    "w": "Pseudocode خطوات مكتوبة بلغة عادية قبل ما تكتب الكود.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "شكل القرار (condition) في الـ Flowchart؟",
    "o": [
     "معيّن (Diamond)",
     "مستطيل",
     "متوازي أضلاع",
     "بيضاوي"
    ],
    "a": 0,
    "w": "المعيّن للقرار، والمستطيل للعملية، والمتوازي أضلاع للمدخل والمخرج.",
    "topic": [
     "مخطط انسيابي"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "طريقة الـ 5 Whys بتستخدم في إيه؟",
    "o": [
     "الوصول للسبب الجذري",
     "حساب المتوسط",
     "ترتيب القائمة",
     "قياس سرعة الكود"
    ],
    "a": 0,
    "w": "بتسأل «ليه» خمس مرات لحد ما توصل للسبب الحقيقي.",
    "topic": [
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   },
   {
    "q": "الـ Sequence في الحل معناه إيه؟",
    "o": [
     "تنفيذ الخطوات بالترتيب واحد ورا التاني",
     "اختيار خطوة واحدة",
     "تكرار خطوة",
     "تجاهل الخطوات"
    ],
    "a": 0,
    "w": "الترتيب الطبيعي: كل خطوة بعد اللي قبلها.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/01-problem-solving-algorithms.pdf"
   }
  ],
  "02": [
   {
    "q": "وظيفة print()؟",
    "o": [
     "تقرأ من المستخدم",
     "تطبع على الشاشة",
     "تحذف متغير",
     "تعمل ملف"
    ],
    "a": 1,
    "w": "input() للقراءة وprint() للطباعة.",
    "topic": [
     "متغير",
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "المتغير في بايثون؟",
    "o": [
     "اسم بيشير لقيمة في الذاكرة",
     "نوع بيانات ثابت",
     "دالة جاهزة",
     "ملف"
    ],
    "a": 0,
    "w": "المتغير اسم مربوط بقيمة قابلة للتغيير.",
    "topic": [
     "متغير",
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "إزاي بنكتب تعليق؟",
    "o": [
     "//",
     "'''",
     "#",
     "/* */"
    ],
    "a": 2,
    "w": "بايثون بتستخدم # للتعليق. التلات علامات ''' بتعمل نص (docstring) مش تعليق.",
    "topic": [
     "متغير",
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "أي اسم متغير صالح؟",
    "o": [
     "2student",
     "student-name",
     "student_name",
     "class"
    ],
    "a": 2,
    "w": "مايبدأش برقم، ممنوع الشرطة، ومش كلمة محجوزة.",
    "topic": [
     "متغير"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "بايثون بتتنفذ عن طريق إيه؟",
    "o": [
     "Interpreter",
     "Compiler",
     "Assembler",
     "Linker"
    ],
    "a": 0,
    "w": "بايثون مفسّرة (interpreter) مش بتترجم الملف كله قبل التنفيذ.",
    "topic": [
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "أي نوع من دول Low-level language؟",
    "o": [
     "Machine code",
     "Python",
     "Java",
     "JavaScript"
    ],
    "a": 0,
    "w": "لغة الآلة قريبة من الهاردوير، وبايثون وجافا High-level.",
    "topic": [
     "الإزاحة"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "input() بترجّع النوع إيه؟",
    "o": [
     "str",
     "int",
     "float",
     "bool"
    ],
    "a": 0,
    "w": "دايمًا بترجع نص، ولو عايز رقم لازم int() أو float().",
    "topic": [
     "نوع البيانات"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "اسم المتغير ينفع يبدأ بإيه؟",
    "o": [
     "حرف أو _",
     "رقم",
     "مسافة",
     "علامة @"
    ],
    "a": 0,
    "w": "مينفعش يبدأ برقم، وباقي الاسم حروف وأرقام و_ بس.",
    "topic": [
     "متغير"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "del x بتعمل إيه؟",
    "o": [
     "تحذف المتغير من الذاكرة",
     "تطبع قيمته",
     "تصفّر قيمته",
     "تحوّله لنص"
    ],
    "a": 0,
    "w": "بعد del مينفعش تستخدم x تاني.",
    "topic": [
     "متغير",
     "تعليق"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   },
   {
    "q": "بايثون بتعرف نوع المتغير إمتى؟",
    "o": [
     "وقت التنفيذ من القيمة اللي بتديها",
     "لازم تكتب النوع قبلها",
     "من اسم المتغير",
     "مبتعرفوش خالص"
    ],
    "a": 0,
    "w": "Dynamically typed: النوع بيتحدد من القيمة وقت التشغيل.",
    "topic": [
     "متغير"
    ],
    "src": "bank",
    "ref": "files/programming/02-intro-to-python.pdf"
   }
  ],
  "03": [
   {
    "q": "نوع 3.14؟",
    "o": [
     "int",
     "float",
     "str",
     "bool"
    ],
    "a": 1,
    "w": "أي كسر عشري float.",
    "topic": [
     "نوع البيانات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "نتيجة \"5\" + \"3\"؟",
    "o": [
     "8",
     "53",
     "خطأ",
     "5 3"
    ],
    "a": 1,
    "w": "الاتنين نص فبيتدمجوا.",
    "topic": [
     "نوع البيانات",
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "المعامل // بيعمل إيه؟",
    "o": [
     "قسمة عادية",
     "قسمة صحيحة بدون كسر",
     "باقي القسمة",
     "الأس"
    ],
    "a": 1,
    "w": "// قسمة صحيحة و% باقي و** أس.",
    "topic": [
     "نوع البيانات",
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "ناتج 2 ** 3؟",
    "o": [
     "6",
     "8",
     "5",
     "9"
    ],
    "a": 1,
    "w": "** هي الأس: 2×2×2=8.",
    "topic": [
     "نوع البيانات",
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "t": "tf",
    "q": "في بايثون، جمع نص ورقم في نفس التعبير بيدّي خطأ TypeError.",
    "o": [
     "صح",
     "خطأ"
    ],
    "a": 0,
    "w": "الجملة صح: نص + رقم = TypeError، لازم تحويل النوع الأول (زي int(\"5\") + 3).",
    "topic": [
     "نوع البيانات",
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "t": "short",
    "q": "اكتب المعامل اللي بيحسب باقي القسمة في بايثون.",
    "answers": [
     "%"
    ],
    "w": "% باقي القسمة، و// القسمة الصحيحة.",
    "topic": [
     "نوع البيانات",
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "أي نوع من دول Immutable؟",
    "o": [
     "Tuple",
     "List",
     "Set",
     "Dictionary"
    ],
    "a": 0,
    "w": "Tuple وstr وint ثابتة، والقوائم والمجموعات والديكشنري بتتعدل.",
    "topic": [
     "نوع البيانات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "ناتج 2 + 3 * 4؟",
    "o": [
     "14",
     "20",
     "24",
     "9"
    ],
    "a": 0,
    "w": "الضرب قبل الجمع في ترتيب العمليات.",
    "topic": [
     "أولوية المعاملات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "أي مقارنة بترجّع True؟",
    "o": [
     "5 >= 5",
     "4 <= 3",
     "10 != 10",
     "3 > 7"
    ],
    "a": 0,
    "w": ">= بتقبل التساوي.",
    "topic": [
     "نوع البيانات"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   },
   {
    "q": "الـ f-string بيتكتب إزاي؟",
    "o": [
     "f\"المجموع {total}\"",
     "\"المجموع {total}\"",
     "f(\"المجموع\", total)",
     "\"{total}\"f"
    ],
    "a": 0,
    "w": "حرف f قبل علامة التنصيص والقيم بين {}.",
    "topic": [
     "مراكم"
    ],
    "src": "bank",
    "ref": "files/programming/03-data-types-expressions-operators.pdf"
   }
  ],
  "04": [
   {
    "q": "الفرق بين = و ==؟",
    "o": [
     "مفيش فرق",
     "= إسناد و == مقارنة",
     "= مقارنة و == إسناد",
     "الاتنين إسناد"
    ],
    "a": 1,
    "w": "== بترجع True/False.",
    "topic": [
     "الجمل الشرطية",
     "الإزاحة"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "ناتج 5 > 3 and 2 > 7؟",
    "o": [
     "True",
     "False",
     "خطأ",
     "None"
    ],
    "a": 1,
    "w": "and محتاجة الشرطين صح.",
    "topic": [
     "نوع البيانات"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "إمتى نستخدم elif؟",
    "o": [
     "لما يكون فيه شرط بديل تاني",
     "لتعريف دالة",
     "للحلقات",
     "للطباعة"
    ],
    "a": 0,
    "w": "elif بتجرّب شرط تاني بعد if.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "الإزاحة بعد if في بايثون؟",
    "o": [
     "اختيارية",
     "إلزامية وبتحدد الكتلة",
     "ممنوعة",
     "بالأقواس"
    ],
    "a": 1,
    "w": "بايثون بتعتمد على الإزاحة مش الأقواس.",
    "topic": [
     "الجمل الشرطية",
     "الإزاحة"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "في سلسلة if/elif، لو أكتر من شرط True؟",
    "o": [
     "أول شرط True بس هو اللي بيتنفذ",
     "كل الشروط بتتنفذ",
     "آخر شرط بس",
     "else بيتنفذ"
    ],
    "a": 0,
    "w": "أول True يكسب والباقي بيتخطى.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "إزاي بنكتب if قصيرة في سطر واحد (ternary)؟",
    "o": [
     "grade = \"ناجح\" if mark >= 50 else \"راسب\"",
     "if mark >= 50 then grade = \"ناجح\"",
     "grade = if(mark >= 50, \"ناجح\")",
     "if: grade = \"ناجح\""
    ],
    "a": 0,
    "w": "Ternary: القيمة لو صح if الشرط else القيمة لو غلط.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "خطأ ترتيب الشروط بيحصل لما…",
    "o": [
     "الشرط العام ييجي قبل الشرط الأخص",
     "تستخدم elif",
     "تسيب else",
     "تستخدم >="
    ],
    "a": 0,
    "w": "الأخص الأول: score >= 90 قبل score >= 60.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "الإزاحة (indentation) المتفق عليها في بايثون كام مسافة؟",
    "o": [
     "4",
     "2",
     "8",
     "مسافة واحدة"
    ],
    "a": 0,
    "w": "4 مسافات لكل مستوى، ولازم تكون ثابتة في نفس الكتلة.",
    "topic": [
     "الجمل الشرطية",
     "الإزاحة"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "عايز تقارن قيمة واحدة بحالات كتير (زي يوم الأسبوع)؟",
    "o": [
     "match-case",
     "for",
     "while",
     "def"
    ],
    "a": 0,
    "w": "match-case زي switch في لغات تانية.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   },
   {
    "q": "الـ else في if-else بيتنفذ إمتى؟",
    "o": [
     "لما الشرط False",
     "لما الشرط True",
     "دايمًا",
     "لما الشرط فيه خطأ كتابة"
    ],
    "a": 0,
    "w": "else مالوش شرط، بيتنفذ لما كل اللي قبله False.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/04-condition-statements.pdf"
   }
  ],
  "05": [
   {
    "q": "range(1,5) بتولّد؟",
    "o": [
     "1..5",
     "1..4",
     "0..4",
     "أرقام عشوائية"
    ],
    "a": 1,
    "w": "بتقف قبل stop.",
    "topic": [
     "حلقة for"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "for i in range(3) كام تكرار؟",
    "o": [
     "2",
     "3",
     "4",
     "1"
    ],
    "a": 1,
    "w": "0,1,2 يعني 3 مرات.",
    "topic": [
     "حلقة for"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "break بتعمل إيه؟",
    "o": [
     "تخرج من الحلقة",
     "تتخطى التكرار الحالي",
     "تعيد الحلقة",
     "توقف البرنامج"
    ],
    "a": 0,
    "w": "continue هي اللي بتتخطى التكرار الحالي.",
    "topic": [
     "حلقة for",
     "مراكم"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "الحلقة while بتستمر طول ما…",
    "o": [
     "الشرط True",
     "الشرط False",
     "العداد أقل من 10",
     "في break"
    ],
    "a": 0,
    "w": "بتقف لما الشرط يبقى False.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "range(2, 11, 2) بتولّد؟",
    "o": [
     "2,4,6,8,10",
     "2,3,4,...,10",
     "2,4,6,8",
     "0,2,4,...,10"
    ],
    "a": 0,
    "w": "الـ step = 2، والـ stop مش بيتضمن.",
    "topic": [
     "تقطيع"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "range(10, 0) من غير step بتولّد إيه؟",
    "o": [
     "مفيش حاجة (فاضية)",
     "10 لـ1",
     "0 لـ10",
     "10 لـ0"
    ],
    "a": 0,
    "w": "الـ step الافتراضي +1، فمش هيتحرك ناحية الصفر.",
    "topic": [
     "حلقة for",
     "مراكم"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "الـ Counter معناه إيه؟",
    "o": [
     "متغير بيزيد بواحد كل تكرار",
     "متغير بيجمع القيم",
     "قائمة أسعار",
     "شرط في الحلقة"
    ],
    "a": 0,
    "w": "Counter بيعدّ التكرارات، والـ Accumulator بيجمع القيم.",
    "topic": [
     "مراكم"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "عايز تلف على قائمة بفهرس كل عنصر؟",
    "o": [
     "for i in range(len(lst))",
     "for i in lst",
     "while lst",
     "for i in len(lst)"
    ],
    "a": 0,
    "w": "range(len(lst)) بتديك الفهرس، وlst لوحدها بتديك العناصر.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "حلقة جوه حلقة بتتسمى إيه؟",
    "o": [
     "Nested loop",
     "Infinite loop",
     "Recursion",
     "Break"
    ],
    "a": 0,
    "w": "الحلقة الداخلية بتتنفذ كاملة مع كل تكرار للخارجية.",
    "topic": [
     "حلقة for"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   },
   {
    "q": "continue بتعمل إيه؟",
    "o": [
     "تتخطى باقي التكرار الحالي وتكمل اللي بعده",
     "تخرج من الحلقة",
     "توقف البرنامج",
     "تعيد الحلقة من الأول"
    ],
    "a": 0,
    "w": "break تخرج من الحلقة، continue تتخطى التكرار الحالي بس.",
    "topic": [
     "حلقة for",
     "مراكم"
    ],
    "src": "bank",
    "ref": "files/programming/05-loops-and-control-structures.pdf"
   }
  ],
  "06": [
   {
    "q": "إزاي نعرّف دالة؟",
    "o": [
     "function name()",
     "def name():",
     "define name()",
     "fun name()"
    ],
    "a": 1,
    "w": "def ثم الاسم ثم أقواس ونقطتين.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "return بتعمل إيه؟",
    "o": [
     "تطبع",
     "ترجّع قيمة وتنهي الدالة",
     "توقف البرنامج",
     "تعرف متغير"
    ],
    "a": 1,
    "w": "return بترجّع النتيجة.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "الـ Parameter هو…",
    "o": [
     "القيمة وقت النداء",
     "المتغير في تعريف الدالة",
     "نوع الإرجاع",
     "اسم الدالة"
    ],
    "a": 1,
    "w": "الباراميتر في التعريف والأرجيومنت وقت النداء.",
    "topic": [
     "نطاق المتغير"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "أهم فايدة للدوال؟",
    "o": [
     "تطويل الكود",
     "إعادة الاستخدام والتنظيم",
     "تسريع النت",
     "تقليل الملفات"
    ],
    "a": 1,
    "w": "كود قابل لإعادة الاستخدام وأسهل في الصيانة.",
    "topic": [
     "دالة",
     "نطاق المتغير"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "الـ Argument هو…",
    "o": [
     "القيمة اللي بتبعتها وقت نداء الدالة",
     "المتغير في تعريف الدالة",
     "نوع القيمة المرجعة",
     "اسم الدالة"
    ],
    "a": 0,
    "w": "Parameter في التعريف، Argument وقت النداء.",
    "topic": [
     "نطاق المتغير"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "دالة من غير return بترجّع إيه؟",
    "o": [
     "None",
     "0",
     "نص فاضي",
     "خطأ"
    ],
    "a": 0,
    "w": "مفيش return يعني القيمة None.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "def greet(name=\"Student\") — ده إيه؟",
    "o": [
     "Default parameter",
     "Return value",
     "Global variable",
     "Syntax error"
    ],
    "a": 0,
    "w": "قيمة افتراضية بتستخدم لو مبعتتش الوسيط.",
    "topic": [
     "متغير"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "الفرق بين print و return؟",
    "o": [
     "print بتعرض، وreturn بترجّع القيمة للاستخدام",
     "مفيش فرق",
     "return بتعرض بس",
     "print بترجّع قيمة"
    ],
    "a": 0,
    "w": "print للمخرجات على الشاشة، return للقيمة اللي هتستخدمها.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "لو استدعيت الدالة قبل تعريفها في الكود؟",
    "o": [
     "NameError",
     "بتشتغل عادي",
     "ترجّع None",
     "IndentationError"
    ],
    "a": 0,
    "w": "def لازم تكون قبل أول استخدام للدالة.",
    "topic": [
     "دالة"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   },
   {
    "q": "المتغير اللي بيتعرّف جوه الدالة بيكون…",
    "o": [
     "Local scope",
     "Global scope",
     "ثابت",
     "مشترك بين كل الدوال"
    ],
    "a": 0,
    "w": "المتغير المحلي موجود جوه الدالة بس.",
    "topic": [
     "نطاق المتغير"
    ],
    "src": "bank",
    "ref": "files/programming/06-functions-and-modular-programming.pdf"
   }
  ],
  "07": [
   {
    "q": "فتح ملف للقراءة؟",
    "o": [
     "open(\"f.txt\",\"r\")",
     "open(\"f.txt\",\"w\")",
     "read(\"f.txt\")",
     "file(\"f.txt\")"
    ],
    "a": 0,
    "w": "r قراءة وw كتابة وa إضافة.",
    "topic": [
     "الفتح الآمن"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "الوضع \"w\" لو الملف موجود؟",
    "o": [
     "بيضيف",
     "بيمسح ويكتب من الأول",
     "بيقرأ",
     "بيمنع الكتابة"
    ],
    "a": 1,
    "w": "w بيمسح المحتوى القديم.",
    "topic": [
     "نمط فتح الملف"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "ليه with open؟",
    "o": [
     "أسرع",
     "بيقفل الملف تلقائيًا",
     "بيشفّر",
     "بيضغط"
    ],
    "a": 1,
    "w": "بيضمن الإغلاق حتى لو حصل خطأ.",
    "topic": [
     "الفتح الآمن"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "readlines() بترجّع؟",
    "o": [
     "نص واحد",
     "قائمة بالأسطر",
     "عدد الأسطر",
     "أول سطر"
    ],
    "a": 1,
    "w": "list كل عنصر سطر.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "الوضع \"a\" بيعمل إيه؟",
    "o": [
     "يضيف في آخر الملف من غير ما يمسح",
     "يمسح ويكتب من الأول",
     "يقرأ بس",
     "يعمل ملف جديد دايمًا"
    ],
    "a": 0,
    "w": "append بيضيف، والوضع w بيمسح ويكتب من الأول.",
    "topic": [
     "نمط فتح الملف"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "read() بترجّع إيه؟",
    "o": [
     "الملف كله نص واحد",
     "قائمة أسطر",
     "أول سطر بس",
     "عدد الأسطر"
    ],
    "a": 0,
    "w": "readlines() هي اللي بترجع قائمة بالأسطر.",
    "topic": [
     "نمط فتح الملف",
     "الفتح الآمن"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "ليه بنستخدم strip() مع كل سطر؟",
    "o": [
     "تشيل \\n والمسافات الزيادة",
     "تحوّل النص لرقم",
     "ترتب الأسطر",
     "تقفل الملف"
    ],
    "a": 0,
    "w": "كل سطر جاي في آخره \\n، وprint بتضيف سطر جديد كمان.",
    "topic": [
     "الإزاحة"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "writelines() بتضيف \\n لوحدها؟",
    "o": [
     "لأ، لازم تضيفه إنت",
     "أيوه دايمًا",
     "أيوه لو الوضع a",
     "بس في ملفات CSV"
    ],
    "a": 0,
    "w": "writelines بتكتب النصوص زي ما هي من غير ما تضيف سطر جديد.",
    "topic": [
     "نمط فتح الملف",
     "الفتح الآمن"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   },
   {
    "q": "لقراءة ملف CSV في بايثون بنستخدم؟",
    "o": [
     "import csv",
     "import file",
     "import open",
     "مفيش، read() بس"
    ],
    "a": 0,
    "w": "مكتبة csv جاهزة جوه بايثون.",
    "topic": [
     "الفتح الآمن"
    ],
    "src": "bank",
    "ref": "files/programming/07-file-handling.pdf"
   }
  ],
  "08": [
   {
    "q": "ترتيب أول عنصر في القائمة؟",
    "o": [
     "1",
     "0",
     "-1",
     "حسب القائمة"
    ],
    "a": 1,
    "w": "الفهرسة بتبدأ من 0.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "append() بتعمل إيه؟",
    "o": [
     "تضيف في الآخر",
     "تحذف",
     "ترتب",
     "تقلب"
    ],
    "a": 0,
    "w": "insert بتضيف في مكان محدد.",
    "topic": [
     "نمط فتح الملف"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "ناتج lst[1:3]؟",
    "o": [
     "العنصر 1 و2",
     "من الفهرس 1 لحد قبل 3",
     "من 1 لـ 3 شاملين",
     "خطأ"
    ],
    "a": 1,
    "w": "الـ slicing بيقف قبل النهاية.",
    "topic": [
     "تقطيع"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "القوائم في بايثون…",
    "o": [
     "ثابتة",
     "قابلة للتعديل",
     "نوع واحد بس",
     "مفيهاش ترتيب"
    ],
    "a": 1,
    "w": "mutable: تضيف وتحذف وتعدّل.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "a.append([4, 5]) على قائمة فيها [1, 2] بتعمل إيه؟",
    "o": [
     "تضيف القائمة كلها كعنصر واحد",
     "تضيف 4 و5 كعنصرين",
     "تضيف 4 بس",
     "ترمي خطأ"
    ],
    "a": 0,
    "w": "extend هي اللي بتضيف العناصر واحد واحد.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "الفرق بين remove و pop؟",
    "o": [
     "remove بالشيمة و pop بالفهرس",
     "remove بالفهرس و pop بالشيمة",
     "مفيش فرق",
     "pop بتشيل كل العناصر"
    ],
    "a": 0,
    "w": "pop كمان بترجع العنصر اللي شالته.",
    "topic": [
     "قائمة",
     "تقطيع"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "lst[-1] بتجيب إيه؟",
    "o": [
     "آخر عنصر",
     "أول عنصر",
     "خطأ",
     "العنصر اللي قبل الأخير"
    ],
    "a": 0,
    "w": "الفهرس السالب بيعد من آخر القائمة.",
    "topic": [
     "تقطيع"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "pop() من غير فهرس بتشيل؟",
    "o": [
     "آخر عنصر",
     "أول عنصر",
     "العنصر اللي في النص",
     "عنصر عشوائي"
    ],
    "a": 0,
    "w": "الافتراضي إنها تشيل آخر عنصر.",
    "topic": [
     "قائمة",
     "تقطيع"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "عايز ترتب القائمة نفسها؟",
    "o": [
     "lst.sort()",
     "sorted(lst)",
     "lst.order()",
     "sort(lst)"
    ],
    "a": 0,
    "w": "sort بتعدل القائمة نفسها، وsorted بترجع قائمة جديدة.",
    "topic": [
     "قائمة"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   },
   {
    "q": "إزاي تتأكد إن عنصر موجود في القائمة؟",
    "o": [
     "if item in lst",
     "if lst.contains(item)",
     "if lst.find(item)",
     "if item = lst"
    ],
    "a": 0,
    "w": "in بترجع True أو False.",
    "topic": [
     "الجمل الشرطية"
    ],
    "src": "bank",
    "ref": "files/programming/08-lists-manipulations.pdf"
   }
  ]
 },
 "data": {
  "01": [
   {
    "q": "الفرق بين Data و Information؟",
    "o": [
     "مفيش فرق",
     "البيانات حقائق خام والمعلومات بيانات ليها معنى وسياق",
     "المعلومات أرقام بس",
     "البيانات أصدق"
    ],
    "a": 1,
    "w": "درجات خام = بيانات؛ متوسط وأعلى درجة = معلومات.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "كم مرحلة في دورة حياة البيانات؟",
    "o": [
     "3",
     "5",
     "7",
     "9"
    ],
    "a": 2,
    "w": "جمع، تخزين، معالجة، تحليل، مشاركة، أرشفة، حذف.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "أول مرحلة في الدورة؟",
    "o": [
     "التحليل",
     "الجمع",
     "الأرشفة",
     "المشاركة"
    ],
    "a": 1,
    "w": "الرحلة بتبدأ بالجمع.",
    "topic": [
     "بيانات ومعلومات",
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "آخر مرحلة؟",
    "o": [
     "التحليل",
     "المشاركة",
     "الأرشفة أو الحذف",
     "التخزين"
    ],
    "a": 2,
    "w": "بعد انتهاء الفايدة بتتأرشف أو تتحذف بأمان.",
    "topic": [
     "بيانات ومعلومات",
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "مرحلة المعالجة في دورة حياة البيانات بتشمل إيه؟",
    "o": [
     "تنظيف وتحويل وتجهيز البيانات",
     "جمع البيانات من المصادر",
     "أرشفة البيانات",
     "حذف البيانات"
    ],
    "a": 0,
    "w": "المعالجة بعد الجمع وقبل التحليل: تنظيف وتحويل وتجهيز.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "ليه بنوثّق خطوات معالجة البيانات؟",
    "o": [
     "عشان التحليل يبقى قابل للتكرار والمراجعة",
     "عشان الملف يبقى أكبر",
     "عشان السرعة بس",
     "مش مهمة"
    ],
    "a": 0,
    "w": "التوثيق بيخلي أي حد يقدر يعيد نفس الخطوات ويتحقق من النتيجة.",
    "topic": [
     "قرار موثّق"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "التحليل في دورة الحياة معناه؟",
    "o": [
     "استخراج أنماط واستنتاجات من البيانات",
     "نسخ البيانات",
     "حذف القيم الناقصة",
     "ضغط الملفات"
    ],
    "a": 0,
    "w": "التحليل بيحوّل البيانات لمعلومات تدعم القرار.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "التخزين في دورة الحياة بيضمن إيه؟",
    "o": [
     "حفظ البيانات بشكل آمن ويمكن الرجوع له",
     "مسح البيانات القديمة",
     "زيادة حجم البيانات",
     "تحويل الصيغ بس"
    ],
    "a": 0,
    "w": "التخزين بيحفظ البيانات للاستخدام والرجوع بعدين.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   },
   {
    "q": "لو دورة حياة البيانات اتخطّت مرحلة الجودة؟",
    "o": [
     "التحليل بيطلع نتائج غير موثوقة",
     "مفيش أي تأثير",
     "البيانات بتبقى أسرع",
     "التخزين بيبوظ"
    ],
    "a": 0,
    "w": "جودة البيانات بتحدد جودة أي تحليل بعدها.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/01-introduction-to-data-lifecycle.pdf"
   }
  ],
  "02": [
   {
    "q": "البيانات المهيكلة مثالها؟",
    "o": [
     "فيديو",
     "جداول وقواعد بيانات",
     "صور",
     "تسجيلات صوتية"
    ],
    "a": 1,
    "w": "صفوف وأعمدة منظمة.",
    "topic": [
     "بيانات مهيكلة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "JSON بتعتبر بيانات…",
    "o": [
     "مهيكلة تمامًا",
     "شبه مهيكلة",
     "غير مهيكلة",
     "نص عادي"
    ],
    "a": 1,
    "w": "فيها مفاتيح ووسوم لكن مش جدول صارم.",
    "topic": [
     "شبه مهيكلة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "أي نوع كمّي (Numerical)؟",
    "o": [
     "الاسم",
     "الدرجة 85",
     "المدينة",
     "اللون"
    ],
    "a": 1,
    "w": "الأرقام اللي بنحسب عليها.",
    "topic": [
     "بيانات مهيكلة",
     "شبه مهيكلة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "CSV بيخزّن إزاي؟",
    "o": [
     "قيم مفصولة بفواصل في أسطر",
     "صور مضغوطة",
     "شجرة XML",
     "ملف صوتي"
    ],
    "a": 0,
    "w": "سطر لكل سجل وقيم مفصولة بفواصل.",
    "topic": [
     "اختيار الصيغة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "الصور والفيديوهات بتعتبر بيانات…",
    "o": [
     "غير مهيكلة",
     "مهيكلة",
     "شبه مهيكلة",
     "رقمية بس"
    ],
    "a": 0,
    "w": "مالهاش شكل جدولي منظم زي الجداول.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "XML بيتشبه بـJSON في إيه؟",
    "o": [
     "كلاهما شبه مهيكل وبيوصف البيانات بوسوم/مفاتيح",
     "كلاهما جدول",
     "كلاهما غير مهيكل",
     "كلاهما صورة"
    ],
    "a": 0,
    "w": "XML وJSON شبه مهيكلين وبيوصفوا البيانات بشكل هرمي.",
    "topic": [
     "شبه مهيكلة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "البيانات النوعية (Qualitative) مثالها؟",
    "o": [
     "الاسم أو اللون",
     "العمر",
     "الدرجة 85",
     "عدد الطلاب"
    ],
    "a": 0,
    "w": "النوعية وصفية، والكمية أرقام قابلة للقياس.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "أي صيغة دي مناسبة أكتر لجداول بسيطة؟",
    "o": [
     "CSV",
     "MP4",
     "PNG",
     "DOCX"
    ],
    "a": 0,
    "w": "CSV صفوف وقيم مفصولة بفواصل.",
    "topic": [
     "اختيار الصيغة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   },
   {
    "q": "البيانات المهيكلة بتنفع مع التحليل ليه؟",
    "o": [
     "لأنها منظمة في صفوف وأعمدة",
     "لأنها صغيرة دايمًا",
     "لأنها ملهاش أنواع",
     "لأنها مش محتاجة تنظيف"
    ],
    "a": 0,
    "w": "الشكل الجدولي بيسهّل الاستعلام والتحليل.",
    "topic": [
     "بيانات مهيكلة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-data-types-and-formats.pdf"
   }
  ],
  "03": [
   {
    "q": "الدرجة 92 لوحدها؟",
    "o": [
     "معلومة",
     "بيان خام",
     "تحليل",
     "قرار"
    ],
    "a": 1,
    "w": "من غير سياق تفضل بيانات.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "متوسط 86.25 ده…",
    "o": [
     "بيان خام",
     "معلومة ليها معنى",
     "خطأ",
     "نوع بيانات"
    ],
    "a": 1,
    "w": "الحساب حوّل البيانات لمعلومة.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "المعالجة بتشمل؟",
    "o": [
     "تنظيف وتحويل وتجهيز البيانات",
     "حذف كل البيانات",
     "نشر النتائج",
     "شراء سيرفرات"
    ],
    "a": 0,
    "w": "تنظيف وتنظيم وتحويل.",
    "topic": [
     "السياق",
     "اختيار الصيغة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "إيه اللي بيميز البيانات الجيدة؟",
    "o": [
     "حجمها",
     "دقتها واكتمالها واتساقها",
     "لونها",
     "عدد ملفاتها"
    ],
    "a": 1,
    "w": "الجودة مش الحجم.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "إيه الفرق بين البيانات والمعلومات في المثال؟",
    "o": [
     "الأرقام الخام بيانات، والمتوسط معلومات",
     "الاتنين نفس الحاجة",
     "المتوسط بيانات خام",
     "الأرقام معلومات"
    ],
    "a": 0,
    "w": "المعالجة هي اللي بتحوّل البيانات لمعلومات ليها معنى.",
    "topic": [
     "بيانات ومعلومات",
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "لما نجمع بيانات عن طلاب ونحسب متوسط الدرجات، ده…",
    "o": [
     "معالجة بتحوّل بيانات لمعلومات",
     "جمع بيانات بس",
     "أرشفة",
     "حذف"
    ],
    "a": 0,
    "w": "حساب المتوسط خطوة معالجة.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "البيانات الكاملة والدقيقة والمتسقة توصف بأنها…",
    "o": [
     "بيانات جيدة",
     "بيانات خام",
     "بيانات غير مهيكلة",
     "بيانات ضخمة"
    ],
    "a": 0,
    "w": "أبعاد الجودة: الدقة والاكتمال والاتساق والتفرد.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "لو نفس الطالب متسجل مرتين في الجدول؟",
    "o": [
     "مشكلة تكرار لازم تتحل",
     "زيادة في البيانات",
     "مش مشكلة",
     "بيانات مهيكلة"
    ],
    "a": 0,
    "w": "التكرار بيخلي التحليل غلط، وبيتحل بـdrop_duplicates.",
    "topic": [
     "بيانات مهيكلة",
     "قرار موثّق"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   },
   {
    "q": "بيانات فيها عمود فاضي لنص الصفوف؟",
    "o": [
     "مشكلة اكتمال",
     "مشكلة دقة",
     "مشكلة سرعة",
     "مش مشكلة"
    ],
    "a": 0,
    "w": "النقص بيأثر على الاكتمال وجودة التحليل.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/02-tutorial-data-types-and-formats.pdf"
   }
  ],
  "04": [
   {
    "q": "البيانات الأولية هي…",
    "o": [
     "جمعتها بنفسك لغرضك",
     "منشورة من جهة تانية",
     "قديمة",
     "غير مفهومة"
    ],
    "a": 0,
    "w": "الأولية مباشرة، والثانوية موجودة بالفعل.",
    "topic": [
     "بيانات أولية وثانوية"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "أي واحدة مش طريقة جمع بيانات؟",
    "o": [
     "استبيانات",
     "مقابلات",
     "حساسات",
     "حذف الملفات"
    ],
    "a": 3,
    "w": "طرق الجمع: استبيان، مقابلة، ملاحظة، حساسات، API، سحب ويب.",
    "topic": [
     "اختيار الصيغة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "الـ Sampling معناه؟",
    "o": [
     "جمع كل البيانات",
     "اختيار جزء ممثّل من المجتمع",
     "حذف العينات الغلط",
     "ضغط الملفات"
    ],
    "a": 1,
    "w": "عينة ممثلة تستنتج منها عن الكل.",
    "topic": [
     "أخذ العينات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "قبل جمع البيانات لازم تحدد…",
    "o": [
     "لون التقرير",
     "الهدف والأسئلة والمصدر والطريقة",
     "اسم الملف",
     "عدد الصفحات"
    ],
    "a": 1,
    "w": "التخطيط قبل الجمع.",
    "topic": [
     "بيانات أولية وثانوية",
     "أخذ العينات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "المقابلة (Interview) تعتبر طريقة جمع…",
    "o": [
     "بيانات أولية",
     "بيانات ثانوية",
     "بيانات غير مهيكلة بس",
     "أرشفة"
    ],
    "a": 0,
    "w": "المقابلة بجمعها إنت بنفسك لغرضك، فبتكون أولية.",
    "topic": [
     "بيانات أولية وثانوية"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "البيانات الثانوية هي اللي…",
    "o": [
     "حد تاني جمعها قبل كده",
     "جمعتها بنفسك",
     "ملهاش مصدر",
     "مش موثوقة دايمًا"
    ],
    "a": 0,
    "w": "زي التقارير والإحصائيات الجاهزة من مصادر تانية.",
    "topic": [
     "بيانات أولية وثانوية"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "لو العينة مش ممثّلة للمجتمع؟",
    "o": [
     "النتائج بتطلع متحيّزة",
     "النتائج أدق",
     "مفيش تأثير",
     "البيانات بتزيد"
    ],
    "a": 0,
    "w": "العينة لازم تكون ممثلة عشان النتائج تبقى صحيحة.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "أداة الاستبيان (Questionnaire) بتفيد لما…",
    "o": [
     "عايز تجمع بيانات من عدد كبير بسرعة",
     "عايز تسأل واحد بس",
     "محتاج بيانات تاريخية",
     "مش عارف هدفك"
    ],
    "a": 0,
    "w": "الاستبيان بيوصل لعدد كبير بتكلفة أقل.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   },
   {
    "q": "أهم شرط قبل جمع البيانات؟",
    "o": [
     "تحديد الهدف والأسئلة اللي عايز تجاوبها",
     "شراء سيرفر",
     "اختيار لون الجدول",
     "كتابة الكود الأول"
    ],
    "a": 0,
    "w": "الهدف هو اللي بيحدد المصدر والطريقة.",
    "topic": [
     "الاستكشاف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/03-data-collection-methods.pdf"
   }
  ],
  "05": [
   {
    "q": "أي بُعد من أبعاد جودة البيانات؟",
    "o": [
     "الدقة",
     "اللون",
     "الحجم",
     "السرعة"
    ],
    "a": 0,
    "w": "دقة، اكتمال، اتساق، حداثة، صلاحية، تفرد.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "القيمة الناقصة بتأثر على…",
    "o": [
     "شكل الملف",
     "اكتمال البيانات وصحة التحليل",
     "سرعة النت",
     "اسم الملف"
    ],
    "a": 1,
    "w": "النقص بيخلّي الصورة مش كاملة.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "التكرار معناه؟",
    "o": [
     "سجل متكرر لنفس الحالة",
     "قيمة كبيرة",
     "نص غلط",
     "عمود ناقص"
    ],
    "a": 0,
    "w": "بيضخّم النتائج ويحتاج إزالة.",
    "topic": [
     "القيم الناقصة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "الـ Outlier هو…",
    "o": [
     "قيمة شاذة بعيدة",
     "قيمة ناقصة",
     "عمود جديد",
     "خطأ إملائي"
    ],
    "a": 0,
    "w": "لازم مراجعة: غلط ولا حالة حقيقية.",
    "topic": [
     "قيمة شاذة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "t": "tf",
    "q": "القيمة الشاذة دايمًا خطأ ولازم تتحذف.",
    "o": [
     "صح",
     "خطأ"
    ],
    "a": 1,
    "w": "مش دايمًا: لازم تتحقق، ممكن تكون حالة حقيقية مهمة.",
    "topic": [
     "قيمة شاذة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "t": "short",
    "q": "اكتب اسم البُعد اللي بيمنع تكرار نفس السجل مرتين.",
    "answers": [
     "التفرد",
     "uniqueness",
     "unique"
    ],
    "w": "التفرد (uniqueness).",
    "topic": [
     "أبعاد الجودة",
     "قيمة شاذة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "الدقة (Accuracy) في البيانات معناها؟",
    "o": [
     "القيمة بتوصف الواقع فعلاً",
     "القيمة موجودة",
     "القيمة مش مكررة",
     "القيمة جديدة"
    ],
    "a": 0,
    "w": "الدقة غير الاكتمال والتفرد؛ كل بُعد مختلف.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "بيانات فيها تاريخ ميلاد 1890 لطالب؟",
    "o": [
     "قيمة شاذة لازم تتحقق",
     "قيمة دقيقة",
     "قيمة ناقصة",
     "تكرار"
    ],
    "a": 0,
    "w": "مستحيلة منطقيًا، فبنتحقق منها قبل أي قرار.",
    "topic": [
     "قيمة شاذة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "أي بُعد بيقيس إن البيانات محدّثة؟",
    "o": [
     "الحداثة (Timeliness)",
     "الدقة",
     "التفرد",
     "الاكتمال"
    ],
    "a": 0,
    "w": "بيانات قديمة بتقلل قيمتها حتى لو صح.",
    "topic": [
     "أبعاد الجودة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "الاتساق (Consistency) معناه؟",
    "o": [
     "نفس البيانات متخزنة بنفس الشكل في كل مكان",
     "البيانات كلها أرقام",
     "البيانات كلها نصوص",
     "البيانات محدثة"
    ],
    "a": 0,
    "w": "تعارض التنسيقات (12/1/2026 و2026-01-12) مشكلة اتساق.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   },
   {
    "q": "قبل ما تحذف صف فيه قيمة ناقصة، تعمل إيه؟",
    "o": [
     "تدرس سبب النقص وتقرر وتوثّق",
     "تحذفه على طول",
     "تكمّل بأي رقم",
     "تسيبه ومتقولش لحد"
    ],
    "a": 0,
    "w": "القرار لازم يكون مبني على السبب وموثّق.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/04-data-quality-problems.pdf"
   }
  ],
  "06": [
   {
    "q": "أول خطوة في التنظيف؟",
    "o": [
     "الحذف على طول",
     "فحص البيانات (head/info/describe/shape)",
     "رسم بياني",
     "حفظ الملف"
    ],
    "a": 1,
    "w": "الفهم قبل التعديل.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "info() بتوريك؟",
    "o": [
     "الأعمدة وأنواعها وعدد القيم الموجودة",
     "الرسم البياني",
     "التكرارات بس",
     "المتوسط"
    ],
    "a": 0,
    "w": "ملخص سريع للأنواع والنقص.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "بديل النقص في عمود رقمي فيه قيم شاذة؟",
    "o": [
     "المتوسط",
     "الوسيط (median)",
     "الصفر",
     "أقصى قيمة"
    ],
    "a": 1,
    "w": "المتوسط بيتأثر بالشواذ، الوسيط أأمن.",
    "topic": [
     "القيم الناقصة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "إزاي نشيل المكرر؟",
    "o": [
     "drop_duplicates()",
     "remove_all()",
     "clean()",
     "del_rows()"
    ],
    "a": 0,
    "w": "duplicated() تكشف وdrop_duplicates() تشيل.",
    "topic": [
     "الفحص قبل التعديل",
     "القيم الناقصة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "fillna() بتعمل إيه؟",
    "o": [
     "بتكمّل القيم الناقصة بقيمة تحددها",
     "بتحذف الصفوف الناقصة",
     "بترتب البيانات",
     "بتشيل التكرار"
    ],
    "a": 0,
    "w": "fillna بتعوّض، وdropna بتحذف.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "dropna() بتعمل إيه؟",
    "o": [
     "بتحذف الصفوف اللي فيها قيم ناقصة",
     "بتكمّل النقص",
     "بتشيل الأعمدة كلها",
     "بتحوّل النوع"
    ],
    "a": 0,
    "w": "الحذف حل لما النقص قليل ومش مؤثر.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "في عمود نصي فيه نقص، نكمّل بإيه غالبًا؟",
    "o": [
     "القيمة الأكثر تكرارًا (mode)",
     "الصفر",
     "أكبر قيمة",
     "تاريخ النهاردة"
    ],
    "a": 0,
    "w": "الـmode مناسب للنصوص، والوسيط للأرقام اللي فيها شواذ.",
    "topic": [
     "القيم الناقصة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "describe() بتوريك إيه؟",
    "o": [
     "إحصاءات وصفية زي المتوسط والوسيط والمدى",
     "أسماء الأعمدة بس",
     "عدد الملفات",
     "كود التنظيف"
    ],
    "a": 0,
    "w": "describe بتلخص توزيع الأرقام بسرعة.",
    "topic": [
     "الاستكشاف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   },
   {
    "q": "ليه بنحوّل نوع العمود (مثلاً نص لرقم)؟",
    "o": [
     "عشان نقدر نحسب عليه صح",
     "عشان الملف يبقى أصغر",
     "عشان الشكل يبقى أحلى",
     "مش مهم"
    ],
    "a": 0,
    "w": "عمود نصي فيه أرقام مش هيتحسب صح غير بعد التحويل.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/05-data-cleaning.pdf"
   }
  ],
  "07": [
   {
    "q": "ليه بنجهّز البيانات قبل تعلّم الآلة؟",
    "o": [
     "عشان الشكل",
     "عشان الموديل يتعلم من بيانات نظيفة ومقيّسة",
     "عشان الملف يصغر",
     "عشان نستخدم بايثون"
    ],
    "a": 1,
    "w": "التجهيز بيرفع الدقة ويمنع تحيّز المقاييس.",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "X و y معناهم؟",
    "o": [
     "X الميزات و y الهدف",
     "X الهدف و y الميزات",
     "الاتنين ميزات",
     "الاتنين أهداف"
    ],
    "a": 0,
    "w": "X features و y target.",
    "topic": [
     "الميزات والهدف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "Min-Max Scaling بيعمل إيه؟",
    "o": [
     "بيحوّل القيم لمدى 0–1",
     "بيحذف الشواذ",
     "بيحوّل النص لأرقام",
     "بيرتب الصفوف"
    ],
    "a": 0,
    "w": "Z-score بيطرح المتوسط ويقسم على الانحراف.",
    "topic": [
     "التحجيم"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "الـ Encoding ليه؟",
    "o": [
     "الموديل بيفهم أرقام مش نصوص",
     "لحذف الأعمدة",
     "لتسريع النت",
     "للضغط"
    ],
    "a": 0,
    "w": "One-Hot أو Label Encoding.",
    "topic": [
     "الميزات والهدف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "Standardization (Z-score) بتعمل إيه؟",
    "o": [
     "بتخلي المتوسط 0 والانحراف المعياري 1",
     "بتحوّل لمدى 0–1",
     "بتشيل التكرار",
     "بتكمّل النقص"
    ],
    "a": 0,
    "w": "Min-Max بتحوّل لمدى 0–1، والـStandardization بتعيّر على المتوسط والانحراف.",
    "topic": [
     "التحجيم"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "ليه بنقسم البيانات لتدريب واختبار؟",
    "o": [
     "عشان نقيس أداء الموديل على بيانات مشافهاش",
     "عشان البيانات تبقى أقل",
     "عشان نسرّع الكمبيوتر",
     "مش مهم"
    ],
    "a": 0,
    "w": "التقييم على بيانات جديدة بيكشف الحفظ (overfitting).",
    "topic": [
     "بيانات ومعلومات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "One-Hot Encoding بيستخدم امتى؟",
    "o": [
     "مع الأعمدة الفئوية اللي ملهاش ترتيب",
     "مع الأرقام العشرية",
     "مع الصور",
     "مع التواريخ بس"
    ],
    "a": 0,
    "w": "كل فئة بتتحول لعمود 0/1 عشان الموديل يفهمها.",
    "topic": [
     "الميزات والهدف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "لو فيه عمود نصي حر (زي التعليقات)؟",
    "o": [
     "محتاج معالجة نصية (تنظيف وتقطيع وتحويل)",
     "يتحذف دايمًا",
     "يتحول لرقم على طول",
     "يتساب زي ما هو"
    ],
    "a": 0,
    "w": "النص الحر مش جاهز للموديل، لازم يتحوّل لميزات.",
    "topic": [
     "قرار موثّق"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   },
   {
    "q": "ليه بنشيل الأعمدة اللي مش مؤثرة؟",
    "o": [
     "بتقلل الضوضاء وتسرّع التدريب",
     "بتزوّد الدقة دايمًا",
     "مفيش سبب",
     "عشان الملف يبقى أصغر"
    ],
    "a": 0,
    "w": "الأعمدة غير المفيدة بتضيف ضوضاء وتكلفة.",
    "topic": [
     "الميزات والهدف",
     "التحجيم"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/07-data-preprocessing.pdf"
   }
  ],
  "08": [
   {
    "q": "اللاب بيمشي على إيه؟",
    "o": [
     "دورة حياة البيانات على بيانات خام",
     "تصميم موقع",
     "حل معادلات",
     "نظري بس"
    ],
    "a": 0,
    "w": "تطبيق عملي للمراحل.",
    "topic": [
     "دورة حياة البيانات"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "أول حاجة على بيانات خام؟",
    "o": [
     "حذف صفوف",
     "استكشاف أنواعها ومشاكلها",
     "رسم النتيجة النهائية",
     "حفظ باسم جديد"
    ],
    "a": 1,
    "w": "الاستكشاف قبل التنظيف.",
    "topic": [
     "الاستكشاف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "عمود فيه نقص كبير — القرار الصح؟",
    "o": [
     "تحذفه على طول",
     "تدرس السبب وتقرر وتوثّق",
     "تتجاهل",
     "تضاعف الصفوف"
    ],
    "a": 1,
    "w": "قرار مبني على سبب النقص وأثره.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "توثيق خطوات التنظيف مهم ليه؟",
    "o": [
     "عشان التحليل يبقى قابل للتكرار والمراجعة",
     "عشان الملف يكبر",
     "مش مهم",
     "عشان الأستاذ بس"
    ],
    "a": 0,
    "w": "التوثيق جزء من الشغل الصح.",
    "topic": [
     "قرار موثّق"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "في اللاب، أول خطوة على بيانات خام؟",
    "o": [
     "استكشافها: الأعمدة وأنواعها ومشاكلها",
     "تدريب موديل",
     "حذف الصفوف",
     "رسم النتائج"
    ],
    "a": 0,
    "w": "الاستكشاف بيحدد إيه اللي محتاج تنظيف.",
    "topic": [
     "القيم الناقصة"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "عمود فيه 70% قيم ناقصة؟",
    "o": [
     "تدرس السبب وتقرر (تكميل أو استبعاد) وتوثّق",
     "تكمّله بالصفر على طول",
     "تحذف العمود من غير تفكير",
     "تسيبه"
    ],
    "a": 0,
    "w": "نسبة نقص كبيرة بتخلي القرار أهم، ولازم يتوثّق.",
    "topic": [
     "الفحص قبل التعديل"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "قبل الحساب على عمود تاريخ، لازم…",
    "o": [
     "يتحوّل لصيغة تاريخ مفهومة",
     "يتحذف",
     "يتحوّل لصورة",
     "يتكرر"
    ],
    "a": 0,
    "w": "التواريخ بتتخزن كنص في الخام، ولازم تحويل.",
    "topic": [
     "قرار موثّق",
     "الاستكشاف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "إيه اللي يخلي التحليل قابل للتكرار؟",
    "o": [
     "توثيق الخطوات والكود",
     "الصور الكتير",
     "الملفات المضغوطة",
     "السرعة"
    ],
    "a": 0,
    "w": "التوثيق بيخلي أي حد يعيد نفس التحليل ويوصّل لنفس النتيجة.",
    "topic": [
     "قرار موثّق"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   },
   {
    "q": "آخر خطوة في اللاب؟",
    "o": [
     "مراجعة النتيجة والاستنتاج منها",
     "حذف الملفات",
     "إعادة الجمع",
     "ضغط البيانات"
    ],
    "a": 0,
    "w": "بعد التنظيف والتحليل بتراجع النتيجة وتستنتج.",
    "topic": [
     "الاستكشاف"
    ],
    "src": "bank",
    "ref": "files/data-fundamentals/lab-01-data-lifecycle.pdf"
   }
  ]
 },
 "it": {
  "06": [
   {
    "q": "الـ POST وظيفته إيه؟",
    "o": [
     "بيحمّل التعريفات",
     "بيعمل اختبار عند التشغيل (Power-On Self-Test)",
     "بيخزّن إعدادات الـ CMOS",
     "بيشحن البطارية"
    ],
    "a": 1,
    "w": "POST = Power-On Self-Test، جوه الـ BIOS.",
    "topic": [
     "الفحص الذاتي عند التشغيل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "بطارية المازربورد (CR2032) بتعيش عادةً…",
    "o": [
     "شهر",
     "سنة",
     "٣–٨ سنين",
     "٢٠ سنة"
    ],
    "a": 2,
    "w": "من ٣ لـ ٨ سنين، والحرارة والتشغيل المتكرر بيقصّروا عمرها.",
    "topic": [
     "برنامج الإعداد (BIOS)",
     "الفحص الذاتي عند التشغيل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "قبل تحديث الـ Flash BIOS لازم…",
    "o": [
     "تفصل الكهربا",
     "تاخد نسخة احتياطية من إعدادات CMOS والـ BIOS",
     "تحذف التعريفات",
     "تغيّر البطارية"
    ],
    "a": 1,
    "w": "التحديث بيمسح إعدادات CMOS، فالنسختين الاحتياطيتين إجباريين.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "الـ IRQ معناها…",
    "o": [
     "Input/Output address",
     "Interrupt Request channel",
     "Direct Memory Access",
     "Registry Key"
    ],
    "a": 1,
    "w": "IRQ = قناة طلب مقاطعة.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "الـ Registry في ويندوز…",
    "o": [
     "برنامج منفصل",
     "قاعدة بيانات مركزية لإعدادات الهاردوير",
     "ملف تعريف واحد للطابعة",
     "نسخة احتياطية للـ BIOS"
    ],
    "a": 1,
    "w": "كل التطبيقات بتقرا الإعدادات من الـ Registry.",
    "topic": [
     "تكنولوجيا المعلومات",
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "أعراض تعارض الموارد (Resource Conflict) زي…",
    "o": [
     "الجهاز بيسخن بس",
     "الجهاز بيعلّق أو يعيد التشغيل أثناء الصوت",
     "الشاشة أكبر",
     "الماوس أسرع"
    ],
    "a": 1,
    "w": "من الأعراض: أجهزة بتوقف عن العمل، تعليق أو ريستارت أثناء الصوت.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "إزاي بندخل BIOS Setup وقت التشغيل؟",
    "o": [
     "بالضغط على مفتاح معين فورًا أثناء البوت",
     "من جوه برنامج الوورد",
     "بعد تسجيل الدخول لويندوز",
     "من إعدادات الرام"
    ],
    "a": 0,
    "w": "المفتاح بيتضغط في أول ثواني التشغيل قبل ما الويندوز يقوم.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "لو شلت بطارية CMOS هيحصل إيه؟",
    "o": [
     "إعدادات CMOS بتتمسح",
     "الويندوز بيتحذف",
     "الهارد بيتلف",
     "الرام بتزيد"
    ],
    "a": 0,
    "w": "البطارية بتحافظ على إعدادات CMOS والوقت.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "وصلة Molex في الباور سبلاي بتستخدم في إيه؟",
    "o": [
     "أجهزة قديمة زي الدرايفات القديمة",
     "كارت الشاشة الحديث",
     "المعالج",
     "الشاشة"
    ],
    "a": 0,
    "w": "Molex وصلة 4-pin قديمة للأجهزة القديمة.",
    "topic": [
     "الفحص الذاتي عند التشغيل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   },
   {
    "q": "وصلات 4/8-pin 12V بتغذي إيه؟",
    "o": [
     "اللوحة الأم والمعالج",
     "كارت الشاشة بس",
     "الهارد",
     "المراوح بس"
    ],
    "a": 0,
    "w": "دي تغذية إضافية للوحة الأم والمعالج، وكارت الشاشة ليه وصلات PCIe.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/06-configuration-and-power.pdf"
   }
  ],
  "04": [
   {
    "q": "الـ PS/2 connector بتاع الماوس لونه…",
    "o": [
     "بنفسجي",
     "أخضر",
     "أزرق",
     "أسود"
    ],
    "a": 1,
    "w": "الماوس أخضر، والكيبورد بنفسجي.",
    "topic": [
     "توافق المحول",
     "أجزاء عالية الفولت"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "الـ Serial port بينقل البيانات إزاي؟",
    "o": [
     "bit واحد في المرة",
     "8 bits مع بعض",
     "صوت وصورة",
     "واي فاي"
    ],
    "a": 0,
    "w": "Serial = bit واحد ورا التاني.",
    "topic": [
     "حجم السجل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "أنهي منفذ من دول بينقل صوت (Audio)؟",
    "o": [
     "VGA",
     "DVI-D",
     "HDMI",
     "DB-9"
    ],
    "a": 2,
    "w": "HDMI وDisplayPort بينقلوا صوت، VGA وDVI لأ.",
    "topic": [
     "توافق المحول",
     "أجزاء عالية الفولت"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "VGA إشارته…",
    "o": [
     "Digital",
     "Analog",
     "Both",
     "مش معروف"
    ],
    "a": 1,
    "w": "VGA = analog، ومش بينقل صوت.",
    "topic": [
     "توافق المحول",
     "أجزاء عالية الفولت"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "DisplayPort سرعته قد إيه؟",
    "o": [
     "7.92 Gb/s",
     "25.92 Gb/s",
     "48 Gb/s",
     "N/A"
    ],
    "a": 1,
    "w": "DisplayPort 25.92 Gb/s، وHDMI 48 Gb/s.",
    "topic": [
     "توافق المحول",
     "أجزاء عالية الفولت"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "USB اختصار لـ…",
    "o": [
     "Universal Serial Bus",
     "United System Board",
     "Universal Sound Board",
     "Unique Serial Buffer"
    ],
    "a": 0,
    "w": "Universal Serial Bus — بروتوكول لنقل البيانات.",
    "topic": [
     "النواقل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "منفذ RJ-45 بيستخدم في إيه؟",
    "o": [
     "كابل الشبكة (Ethernet)",
     "الماوس",
     "السماعات",
     "الشاشة"
    ],
    "a": 0,
    "w": "RJ-45 هو منفذ كابل الشبكة السلكية.",
    "topic": [
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "منفذ DVI بينقل إيه؟",
    "o": [
     "إشارة فيديو للشاشة",
     "صوت",
     "بيانات شبكة",
     "طاقة"
    ],
    "a": 0,
    "w": "DVI منفذ عرض، وفيه منه Digital وAnalog.",
    "topic": [
     "تكنولوجيا المعلومات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "كابل SATA بيوصّل إيه؟",
    "o": [
     "الهارد أو الـSSD باللوحة الأم",
     "الشاشة بالكارت",
     "الكيبورد بالجهاز",
     "الراوتر بالشبكة"
    ],
    "a": 0,
    "w": "SATA لكروت التخزين والدرايفات.",
    "topic": [
     "التخزين"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   },
   {
    "q": "إزاي تفرّق بين منفذ USB 2.0 و3.0 بالعين؟",
    "o": [
     "3.0 لونه أزرق و2.0 أسود",
     "3.0 أسود و2.0 أزرق",
     "مفيش فرق في اللون",
     "3.0 أخضر و2.0 أزرق"
    ],
    "a": 0,
    "w": "اللون الأزرق جوه المنفذ علامة USB 3.0.",
    "topic": [
     "توافق المحول",
     "أجزاء عالية الفولت"
    ],
    "src": "bank",
    "ref": "files/it-essentials/pc-components-tutorial.pdf"
   }
  ],
  "01": [
   {
    "q": "الـ IT بتشمل إيه؟",
    "o": [
     "استخدام الحواسيب والشبكات لتخزين ومعالجة ونقل البيانات",
     "تصنيع المعالجات بس",
     "برمجة الألعاب",
     "صيانة السيارات"
    ],
    "a": 0,
    "w": "أنظمة حاسوبية وشبكات لمعالجة البيانات.",
    "topic": [
     "تكنولوجيا المعلومات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "المكونات الأساسية لأي نظام حاسوبي؟",
    "o": [
     "إدخال، معالجة، إخراج، تخزين",
     "الشاشة بس",
     "الإنترنت",
     "البرامج فقط"
    ],
    "a": 0,
    "w": "أي نظام: إدخال ← معالجة ← إخراج مع تخزين.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "إيه الـ ESD؟",
    "o": [
     "كهرباء ساكنة ممكن تتلف المكونات",
     "نوع كابل",
     "برنامج حماية",
     "مقاس شاشة"
    ],
    "a": 0,
    "w": "سبب استخدام أسورة الحماية.",
    "topic": [
     "السلامة أولًا"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "الصيانة الوقائية هدفها؟",
    "o": [
     "إصلاح بعد العطل",
     "منع الأعطال قبل حدوثها",
     "تغيير الجهاز",
     "تسريع النت"
    ],
    "a": 1,
    "w": "تنظيف وفحص دوري يطوّل عمر الجهاز.",
    "topic": [
     "الصيانة الوقائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "المكونات المادية (Hardware) هي…",
    "o": [
     "الأجزاء اللي بتتشاف وتتلمس",
     "البرامج والتعليمات",
     "نظام التشغيل",
     "الملفات المحفوظة"
    ],
    "a": 0,
    "w": "السوفتوير هو البرامج، والهاردوير هو الأجزاء المادية.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "العمليات الأربعة الأساسية اللي بيعملها الحاسوب؟",
    "o": [
     "الإدخال والمعالجة والتخزين والإخراج",
     "الطباعة والمسح والنسخ",
     "التشغيل والإيقاف وإعادة التشغيل",
     "التحميل والتصفح والتنزيل"
    ],
    "a": 0,
    "w": "أي نظام حاسوبي: إدخال ← معالجة ← تخزين ← إخراج.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "الـ Byte بيساوي كام بت؟",
    "o": [
     "8",
     "4",
     "16",
     "1024"
    ],
    "a": 0,
    "w": "البت 0 أو 1، والبايت 8 بت.",
    "topic": [
     "تكنولوجيا المعلومات",
     "الصيانة الوقائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "شهادة CompTIA A+ بتتكوّن من كام امتحان؟",
    "o": [
     "اتنين: Core 1 وCore 2",
     "امتحان واحد",
     "تلاتة",
     "أربعة"
    ],
    "a": 0,
    "w": "Core 1 للهاردوير والشبكات، وCore 2 لأنظمة التشغيل والأمان.",
    "topic": [
     "الفحص الذاتي عند التشغيل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   },
   {
    "q": "أهم حاجة في تعامل الفني مع العميل؟",
    "o": [
     "الاستماع الفعّال وعدم مقاطعته",
     "الكلام السريع",
     "تجنّب الأسئلة",
     "إنه يلوم حد تاني"
    ],
    "a": 0,
    "w": "الاستماع الفعّال وطرح أسئلة مفتوحة من أهم المهارات الشخصية للفني.",
    "topic": [
     "تكنولوجيا المعلومات",
     "الصيانة الوقائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/01-it-essentials.pdf"
   }
  ],
  "02": [
   {
    "q": "الـ CPU بيعمل إيه؟",
    "o": [
     "بينفّذ التعليمات ويعالج البيانات",
     "بيخزّن دايمًا",
     "بيوصل الكهرباء",
     "بيبرد"
    ],
    "a": 0,
    "w": "وحدة المعالجة المركزية.",
    "topic": [
     "النواقل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "الـ RAM بتختلف عن الهارد في إنها…",
    "o": [
     "مؤقتة وبتمسح بالقفل",
     "أبطأ",
     "بتخزّن دايمًا",
     "أغلى"
    ],
    "a": 0,
    "w": "RAM تطايرية والهارد تخزين دائم.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "لما تشتري AC Adapter لازم…",
    "o": [
     "يكون متوافق مع موديل اللابتوب",
     "أي محول يمشي",
     "فولت أعلى",
     "مش مهم"
    ],
    "a": 0,
    "w": "محول غلط يتلف الجهاز أو المحول.",
    "topic": [
     "توافق المحول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "قبل فك أي جهاز؟",
    "o": [
     "تفصل الكهرباء وتستخدم حماية ESD",
     "تشتغل بسرعة",
     "تفتحه شغال",
     "تشيل المروحة بس"
    ],
    "a": 0,
    "w": "سلامة أولًا.",
    "topic": [
     "السلامة أولًا"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "t": "tf",
    "q": "الـ RAM بتحتفظ بالبيانات بعد فصل الكهرباء.",
    "o": [
     "صح",
     "خطأ"
    ],
    "a": 1,
    "w": "الرام ذاكرة متطايرة، الهارد هو اللي بيحفظ.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "الـ Power Supply بيحوّل إيه؟",
    "o": [
     "AC لـ DC بجهد أقل",
     "DC لـ AC",
     "AC لـ AC",
     "DC لـ DC"
    ],
    "a": 0,
    "w": "بياخد كهرباء الحائط المتردد ويحوّلها لجهد مستمر أقل للمكونات.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "أشهر نوع Power Supply في السوق اليوم؟",
    "o": [
     "ATX12V",
     "AT",
     "EPS12V",
     "BTX"
    ],
    "a": 0,
    "w": "ATX12V هو الأكثر انتشارًا، وEPS12V للسرافرات والأجهزة العالية.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "الفولتيات الشائعة الخارجة من الباور سبلاي؟",
    "o": [
     "3.3 و5 و12 فولت",
     "1.5 و2 و3 فولت",
     "12 و24 و48 فولت",
     "5 و9 و15 فولت"
    ],
    "a": 0,
    "w": "3.3 و5 للدوائر الرقمية، و12 للموتورات والمراوح.",
    "topic": [
     "الذاكرة العشوائية",
     "التخزين"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "الـ Northbridge بيتحكم في إيه؟",
    "o": [
     "الوصول السريع للرام وكارت الشاشة",
     "الأجهزة البطيئة زي الهارد والـUSB",
     "الكيبورد والماوس",
     "الشاشة بس"
    ],
    "a": 0,
    "w": "الـ Southbridge هو اللي بيتعامل مع الأجهزة الأبطأ.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   },
   {
    "q": "الـ ECC في الذاكرة بيعمل إيه؟",
    "o": [
     "يكتشف أخطاء متعددة ويصحّح خطأ واحد",
     "مبيكتشفش أخطاء خالص",
     "بيزوّد سرعة الرام",
     "بيقلل سعة الرام"
    ],
    "a": 0,
    "w": "Parity بيكتشف بس، وECC بيكتشف ويصحّح خطأ واحد.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/02-it-essentials.pdf"
   }
  ],
  "03": [
   {
    "q": "أول خطوة في تجميع ديسك توب؟",
    "o": [
     "تجهيز اللوحة الأم (CPU + RAM + مشتت)",
     "توصيل الكهرباء",
     "تشغيل النظام",
     "تركيب الشاشة"
    ],
    "a": 0,
    "w": "تجهيز اللوحة قبل تثبيتها في الكيس.",
    "topic": [
     "ترتيب التجميع"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "أهم قاعدة سلامة جوّه الكيس؟",
    "o": [
     "حماية ESD وفصل الكهرباء",
     "الإسراع",
     "أدوات معدنية حادة",
     "العمل على سجادة"
    ],
    "a": 0,
    "w": "قاعدتين أساسيتين.",
    "topic": [
     "السلامة أولًا"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "لو الجهاز مابيشتغلش بعد التجميع، تراجع إيه الأول؟",
    "o": [
     "التوصيلات والطاقة وتثبيت الـ RAM",
     "تعيد شراء جهاز",
     "تحذف الملفات",
     "تغير الشاشة"
    ],
    "a": 0,
    "w": "ابدأ بالكهرباء والتوصيلات والمكونات الأساسية.",
    "topic": [
     "الذاكرة العشوائية"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "الـ Motherboard هي…",
    "o": [
     "اللوحة اللي بتوصل كل المكونات",
     "مزود الطاقة",
     "وحدة التخزين",
     "الشاشة"
    ],
    "a": 0,
    "w": "بتربط المعالج والذاكرة والتخزين والمنافذ.",
    "topic": [
     "ترتيب التجميع"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "أي مما يلي جهاز إدخال؟",
    "o": [
     "الماسح الضوئي (Scanner)",
     "الشاشة",
     "السماعات",
     "الطابعة"
    ],
    "a": 0,
    "w": "الماسح بياخد بيانات للداخل، والشاشة والطابعة والسماعات إخراج.",
    "topic": [
     "تكنولوجيا المعلومات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "أي مما يلي جهاز إخراج؟",
    "o": [
     "الطابعة",
     "الكيبورد",
     "الماوس",
     "الميكروفون"
    ],
    "a": 0,
    "w": "الطابعة بتطلع النتيجة للمستخدم.",
    "topic": [
     "ترتيب التجميع",
     "السلامة أولًا"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "نظام التشغيل زي Windows بيتصنّف إيه؟",
    "o": [
     "System software",
     "Application software",
     "Hardware",
     "Firmware"
    ],
    "a": 0,
    "w": "نظام التشغيل برنامج نظام، والوورد والمتصفح برامج تطبيقية.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   },
   {
    "q": "الـ Device Driver وظيفته إيه؟",
    "o": [
     "يعرّف نظام التشغيل بالجهاز ويخليه يشتغل",
     "يزوّد سرعة النت",
     "ينضّف الملفات",
     "يشيل الفيروسات"
    ],
    "a": 0,
    "w": "من غير الدرايفر النظام مش بيعرف يتعامل مع الجهاز.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/ict112-tutorial-1.pdf"
   }
  ],
  "05": [
   {
    "q": "حجم السجل (register size) معناه؟",
    "o": [
     "عدد البتات اللي المعالج بيعالجها في المرة",
     "سرعة النت",
     "حجم الهارد",
     "عدد المراوح"
    ],
    "a": 0,
    "w": "معالجات النهارده 64 أو 128 بت.",
    "topic": [
     "حجم السجل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "1 جيجاهيرتز = ؟",
    "o": [
     "ألف دورة/ثانية",
     "مليون دورة/ثانية",
     "مليار دورة/ثانية",
     "تريليون دورة/ثانية"
    ],
    "a": 2,
    "w": "هيرتز = دورة في الثانية.",
    "topic": [
     "سرعة المعالج"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "الناقل الخارجي (external bus) بيوصّل إيه؟",
    "o": [
     "المعالج بالتوسعات والأجهزة",
     "الشاشة بالكهرباء",
     "الهارد بالرام",
     "المعالج بالكاش بس"
    ],
    "a": 0,
    "w": "الناقل الداخلي جوّه المعالج والخارجي للتوسعات.",
    "topic": [
     "النواقل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "الـ GPU مفيد ليه غير الرسوميات؟",
    "o": [
     "حسابات متوازية عامة (GPGPU)",
     "تخزين الملفات",
     "تغذية الكهرباء",
     "الطباعة"
    ],
    "a": 0,
    "w": "مئات الأنوية الصغيرة بتنفع للحسابات المتوازية.",
    "topic": [
     "وحدة معالجة الرسوميات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "الـ PCIe بيسلّم البيانات إزاي؟",
    "o": [
     "full-duplex في الاتجاهين في نفس الوقت",
     "اتجاه واحد بس",
     "عن طريق الواي فاي",
     "عن طريق الرام بس"
    ],
    "a": 0,
    "w": "PCIe أسرع أنواع فتحات التوسعة وبيبعت ويستقبل في نفس الوقت.",
    "topic": [
     "تكنولوجيا المعلومات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "أي جيل توسّع استبدل PCI وAGP؟",
    "o": [
     "PCIe",
     "ISA",
     "VESA",
     "SATA"
    ],
    "a": 0,
    "w": "PCI وPCI-X وAGP اتستبدلوا بـPCIe.",
    "topic": [
     "على اللوحة الأم (On the Motherboard)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "ذاكرة الكاش L1 موجودة فين؟",
    "o": [
     "جوه المعالج نفسه",
     "على الهارد",
     "في الرام بس",
     "على اللوحة الأم"
    ],
    "a": 0,
    "w": "L1 جوه المعالج، وL2 بقت كمان جوه المعالج.",
    "topic": [
     "الذاكرة العشوائية",
     "ترتيب التجميع"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "الناقل الداخلي (internal bus) بيربط إيه؟",
    "o": [
     "المكونات الداخلية للمعالج",
     "اللوحة الأم بالتوسعات",
     "الرام بالهارد",
     "الشاشة بكارت الشاشة"
    ],
    "a": 0,
    "w": "الداخلي جوه المعالج، والخارجي بيربط المعالج بالتوسعات والأجهزة.",
    "topic": [
     "النواقل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   },
   {
    "q": "المعالج ثنائي النواة (dual-core) معناه؟",
    "o": [
     "نواتين معالجين في شريحة واحدة",
     "لوحتين أم",
     "رامتين",
     "هاردين"
    ],
    "a": 0,
    "w": "أكتر من نواة في نفس السوكيت بتوزّع الشغل.",
    "topic": [
     "على اللوحة الأم (On the Motherboard)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/05-on-the-motherboard.pdf"
   }
  ],
  "07": [
   {
    "q": "شبكة البلوتوث بين الكيبورد والجهاز تُصنّف؟",
    "o": [
     "PAN",
     "LAN",
     "MAN",
     "WAN"
    ],
    "a": 0,
    "w": "PAN = شبكة شخصية صغيرة.",
    "topic": [
     "أنواع الشبكات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "في شبكة الـ workgroup؟",
    "o": [
     "كل جهاز مسؤول عن نفسه (peer-to-peer)",
     "فيه سيرفر مركزي",
     "مفيش شبكة",
     "لازم إنترنت"
    ],
    "a": 0,
    "w": "الـ workgroup ند للند.",
    "topic": [
     "شبكة بسيرفر مقابل مجموعة عمل"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "أشهر وسيط نحاسي في الشبكات؟",
    "o": [
     "UTP",
     "STP",
     "ألياف",
     "كوaxial بس"
    ],
    "a": 0,
    "w": "UTP هو الأكثر استخدامًا.",
    "topic": [
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "الكابل المدرّع STP بيتستخدم امتى؟",
    "o": [
     "في أماكن فيها تشويش كهربائي",
     "في البيت دايمًا",
     "للواي فاي",
     "للألياف"
    ],
    "a": 0,
    "w": "التدريع بيقلل التشويش الخارجي.",
    "topic": [
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "الـ LAN بتغطي إيه؟",
    "o": [
     "منطقة واحدة زي مكتب أو مبنى",
     "قارات كاملة",
     "مدينة كاملة بس",
     "الشبكة العالمية بس"
    ],
    "a": 0,
    "w": "LAN محلية، وWAN بتغطي مساحات كبيرة.",
    "topic": [
     "أنواع الشبكات"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "عنوان IPv4 بيتكوّن من كام بت؟",
    "o": [
     "32",
     "64",
     "128",
     "16"
    ],
    "a": 0,
    "w": "IPv4 32 بت، وIPv6 128 بت.",
    "topic": [
     "أنواع الشبكات",
     "شبكة بسيرفر مقابل مجموعة عمل",
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "الـ DHCP بيعمل إيه؟",
    "o": [
     "بيدّي الأجهزة عناوين IP أوتوماتيك",
     "بيحوّل الأسماء لعناوين",
     "بيشفّر البيانات",
     "بيوصّل الطابعة بالشبكة"
    ],
    "a": 0,
    "w": "DHCP بيوزّع العناوين، وDNS بيحوّل الأسماء لعناوين.",
    "topic": [
     "برنامج الإعداد (BIOS)"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "الـ Default Gateway بيعمل إيه؟",
    "o": [
     "بيوصّلك للشبكات التانية عن طريق الراوتر",
     "بيدّي أسماء الدومينات",
     "بيخزن الملفات",
     "بيحمي من الفيروسات"
    ],
    "a": 0,
    "w": "هو عنوان الراوتر اللي بيوصّل شبكتك بالشبكات التانية.",
    "topic": [
     "أنواع الشبكات",
     "شبكة بسيرفر مقابل مجموعة عمل",
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   },
   {
    "q": "الـ APIPA بيظهر إمتى؟",
    "o": [
     "لما الجهاز يطلب عنوان من DHCP وميلاقيش",
     "لما النت يبقى سريع",
     "لما تسطّب ويندوز",
     "لما تفتح المتصفح"
    ],
    "a": 0,
    "w": "لما مفيش DHCP، ويندوز بيدي عنوان 169.254.x.x مؤقت.",
    "topic": [
     "أنواع الشبكات",
     "شبكة بسيرفر مقابل مجموعة عمل",
     "الكابل المجدول"
    ],
    "src": "bank",
    "ref": "files/it-essentials/13-networking.pdf"
   }
  ]
 },
 "math": {
  "10": [
   {
    "q": "المصفوفة [[1,2,3],[4,5,6]] رتبتها؟",
    "o": [
     "2 × 3",
     "3 × 2",
     "2 × 2",
     "3 × 3"
    ],
    "a": 0,
    "w": "الرتبة = عدد الصفوف × عدد الأعمدة.",
    "topic": [
     "المصفوفات (١) — Lec 5 Matrices"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "المنقول (transpose) لمصفوفة 2×3 رتبته؟",
    "o": [
     "3 × 2",
     "2 × 3",
     "3 × 3",
     "2 × 2"
    ],
    "a": 0,
    "w": "المنقول بيقلب الصفوف أعمدة والأعمدة صفوف.",
    "topic": [
     "المصفوفات (١) — Lec 5 Matrices"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "جمع مصفوفتين بيحتاج إيه؟",
    "o": [
     "نفس الرتبة",
     "نفس القيم",
     "مصفوفة مربعة",
     "محدد غير صفر"
    ],
    "a": 0,
    "w": "الجمع والطرح بيتعملوا عنصر بعنصر وبنفس الرتبة.",
    "topic": [
     "المصفوفات (١) — Lec 5 Matrices"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "المصفوفة المربعة هي اللي…",
    "o": [
     "عدد صفوفها = عدد أعمدتها",
     "كل عناصرها أصفار",
     "محددها صفر",
     "فيها صف واحد"
    ],
    "a": 0,
    "w": "زي 2×2 أو 3×3.",
    "topic": [
     "المصفوفات (١) — Lec 5 Matrices"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "ضرب مصفوفة في عدد ثابت بيعمل إيه؟",
    "o": [
     "بيضرب كل عنصر في العدد",
     "بيضرب الصف الأول بس",
     "بيضرب القطر بس",
     "مبيعملش حاجة"
    ],
    "a": 0,
    "w": "الضرب القياسي بيتوزّع على كل عناصر المصفوفة.",
    "topic": [
     "الحذف بطريقة جاوس"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "مصفوفة الصفر (zero matrix)؟",
    "o": [
     "كل عناصرها أصفار",
     "قطرها واحد",
     "محددها واحد",
     "مربعة بس"
    ],
    "a": 0,
    "w": "بتحييد الجمع: A + 0 = A.",
    "topic": [
     "مبدأ الضرب الصفري"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "محدد [[1,0,0],[0,2,0],[0,0,3]]؟",
    "o": [
     "6",
     "0",
     "1",
     "3"
    ],
    "a": 0,
    "w": "في المصفوفة القطرية المحدد = حاصل ضرب عناصر القطر.",
    "topic": [
     "المصفوفات (١) — Lec 5 Matrices"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   },
   {
    "q": "عنصر a₂₃ معناه؟",
    "o": [
     "الصف التاني والعمود التالت",
     "الصف التالت والعمود التاني",
     "العنصر 23",
     "العمود التاني بس"
    ],
    "a": 0,
    "w": "الرقم الأول للصف والتاني للعمود.",
    "topic": [
     "الحذف بطريقة جاوس"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-05-matrices.pdf"
   }
  ],
  "11": [
   {
    "q": "ضرب مصفوفتين A×B بينفع لما…",
    "o": [
     "عدد أعمدة A = عدد صفوف B",
     "عدد صفوف A = عدد صفوف B",
     "الرتبتين متساويين",
     "دايمًا بينفع"
    ],
    "a": 0,
    "w": "شرط الضرب: أعمدة الأولى = صفوف التانية.",
    "topic": [
     "المصفوفات (٢) — Lec 6 Matrices Part 2"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "AB = BA دايمًا؟",
    "o": [
     "لأ، الترتيب بيفرق",
     "أيوه دايمًا",
     "بس في المصفوفات المربعة",
     "بس لو المحدد صفر"
    ],
    "a": 0,
    "w": "ضرب المصفوفات مش إبدالي.",
    "topic": [
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "A × I بتساوي؟",
    "o": [
     "A",
     "I",
     "صفر",
     "A⁻¹"
    ],
    "a": 0,
    "w": "الـ identity بتحييد الضرب زي 1.",
    "topic": [
     "المصفوفات (٢) — Lec 6 Matrices Part 2"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "مصفوفة محدّدها صفر بتتسمى؟",
    "o": [
     "شاذة (singular)",
     "مربعة",
     "قطرية",
     "identity"
    ],
    "a": 0,
    "w": "الشاذة ملهاش مقلوب.",
    "topic": [
     "طريقة المقلوب"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "(AB)ᵀ بتساوي؟",
    "o": [
     "Bᵀ Aᵀ",
     "Aᵀ Bᵀ",
     "AB",
     "A⁻¹ B⁻¹"
    ],
    "a": 0,
    "w": "المنقول بيقلب الترتيب.",
    "topic": [
     "المصفوفات (٢) — Lec 6 Matrices Part 2"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "A² معناه؟",
    "o": [
     "A × A",
     "A + A",
     "2 × A",
     "A⁻¹"
    ],
    "a": 0,
    "w": "الأس في المصفوفات معناه ضرب المصفوفة في نفسها.",
    "topic": [
     "المصفوفات (٢) — Lec 6 Matrices Part 2"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "لو A مربعة وdet(A) ≠ 0، عندها…",
    "o": [
     "مقلوب A⁻¹",
     "مفيش مقلوب",
     "صف أصفار",
     "عمود أصفار"
    ],
    "a": 0,
    "w": "غير شاذة يعني قابلة للعكس.",
    "topic": [
     "طريقة المقلوب"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   },
   {
    "q": "الـ identity في المصفوفات هي…",
    "o": [
     "واحدات على القطر وأصفار برّه",
     "كلها واحدات",
     "كلها أصفار",
     "أول صف واحدات"
    ],
    "a": 0,
    "w": "زي [[1,0],[0,1]].",
    "topic": [
     "المصفوفات (٢) — Lec 6 Matrices Part 2"
    ],
    "src": "bank",
    "ref": "files/mathematics/lec-06-matrices-2.pdf"
   }
  ],
  "05": [
   {
    "q": "فك: 4(x+7)",
    "o": [
     "4x+28",
     "4x+7",
     "x+28",
     "4x−28"
    ],
    "a": 0,
    "w": "4×x = 4x و4×7 = 28.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "فك: 6(2y−5)",
    "o": [
     "12y−30",
     "12y−5",
     "6y−30",
     "12y+30"
    ],
    "a": 0,
    "w": "6×2y = 12y و6×(−5) = −30.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "بسّط: 3(2a−4)+2(a+5)",
    "o": [
     "8a−2",
     "8a+2",
     "6a−2",
     "8a−12"
    ],
    "a": 0,
    "w": "6a−12+2a+10 = 8a−2.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "فك: −5(3m−2n+4)",
    "o": [
     "−15m+10n−20",
     "−15m−10n+20",
     "15m−10n−20",
     "−15m+10n+20"
    ],
    "a": 0,
    "w": "السالب بيتوزع على كل حد.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "بسّط: 7(p−3)−2(2p+6)",
    "o": [
     "3p−33",
     "3p+9",
     "11p−33",
     "3p−9"
    ],
    "a": 0,
    "w": "7p−21−4p−12 = 3p−33.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "فك: 4x(3x²−2x+5)",
    "o": [
     "12x³−8x²+20x",
     "12x²−8x+20",
     "12x³−2x+5",
     "7x³+2x²+9x"
    ],
    "a": 0,
    "w": "4x × كل حد، والأس بيزيد واحد.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "فك: (x+4)(x+3)",
    "o": [
     "x²+7x+12",
     "x²+12",
     "x²+7x+7",
     "x²+12x+7"
    ],
    "a": 0,
    "w": "x²+3x+4x+12 = x²+7x+12.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "فك: (2a−3)(a+5)",
    "o": [
     "2a²+7a−15",
     "2a²−7a−15",
     "2a²+7a+15",
     "2a²+2a−15"
    ],
    "a": 0,
    "w": "2a²+10a−3a−15 = 2a²+7a−15.",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "بسّط: 5a²b + 3ab² − 2a²b + 6ab²",
    "o": [
     "3a²b+9ab²",
     "8a²b+9ab²",
     "3a²b+3ab²",
     "9a²b+3ab²"
    ],
    "a": 0,
    "w": "5a²b−2a²b = 3a²b، و3ab²+6ab² = 9ab².",
    "topic": [
     "أوراق عمل — فك الأقواس والتحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   },
   {
    "q": "حلّل: 6x² + 9x",
    "o": [
     "3x(2x+3)",
     "3(2x²+3x)",
     "x(6x+9x)",
     "9x(2x+1)"
    ],
    "a": 0,
    "w": "العامل المشترك الأكبر 3x.",
    "topic": [
     "التحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/week-2.pdf"
   }
  ],
  "06": [
   {
    "q": "الصيغة القياسية لـ 3x²+7 = 5x؟",
    "o": [
     "3x²−5x+7=0",
     "3x²+5x+7=0",
     "3x²−5x−7=0",
     "3x²+7x−5=0"
    ],
    "a": 0,
    "w": "انقل 5x بالناقص على الشمال.",
    "topic": [
     "الصيغة القياسية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "في 4x²−11x = 3، قيمة c بعد الترتيب؟",
    "o": [
     "−3",
     "3",
     "11",
     "−11"
    ],
    "a": 0,
    "w": "4x²−11x−3=0 فـ c = −3.",
    "topic": [
     "أوراق عمل — المعادلات التربيعية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "حل: x²−9x+20 = 0",
    "o": [
     "x=4 أو x=5",
     "x=−4 أو x=−5",
     "x=2 أو x=10",
     "x=1 أو x=20"
    ],
    "a": 0,
    "w": "(x−4)(x−5)=0.",
    "topic": [
     "أوراق عمل — المعادلات التربيعية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "حل: x²+x−12 = 0",
    "o": [
     "x=−4 أو x=3",
     "x=4 أو x=−3",
     "x=6 أو x=−2",
     "x=12 أو x=−1"
    ],
    "a": 0,
    "w": "(x+4)(x−3)=0.",
    "topic": [
     "أوراق عمل — المعادلات التربيعية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "حل: 3x²−27 = 0",
    "o": [
     "x=±3",
     "x=3 بس",
     "x=±9",
     "مفيش حل حقيقي"
    ],
    "a": 0,
    "w": "x²=9 فـ x=3 أو −3.",
    "topic": [
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "حل: 6x²+9x = 0",
    "o": [
     "x=0 أو x=−3/2",
     "x=0 أو x=3/2",
     "x=−3/2 بس",
     "x=2/3 أو x=0"
    ],
    "a": 0,
    "w": "3x(2x+3)=0.",
    "topic": [
     "التحليل"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "حل: 2x²+7x+3 = 0",
    "o": [
     "x=−1/2 أو x=−3",
     "x=1/2 أو x=3",
     "x=−1 أو x=−6",
     "x=2 أو x=3"
    ],
    "a": 0,
    "w": "(2x+1)(x+3)=0.",
    "topic": [
     "أوراق عمل — المعادلات التربيعية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "(2x−5)(x+3) = 0، الحلول؟",
    "o": [
     "x=5/2 أو x=−3",
     "x=−5/2 أو x=3",
     "x=5 أو x=−3",
     "x=2/5 أو x=−3"
    ],
    "a": 0,
    "w": "كل قوس = صفر: 2x=5 و x=−3.",
    "topic": [
     "أوراق عمل — المعادلات التربيعية"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "مبدأ الضرب الصفري معناه إيه؟",
    "o": [
     "لو حاصل الضرب = صفر، يبقى واحد من العوامل = صفر",
     "لو الحد = صفر يبقى المعادلة غلط",
     "بنقسم على المعامل",
     "بنضرب الطرفين في صفر"
    ],
    "a": 0,
    "w": "ده أساس الحل بالتحليل.",
    "topic": [
     "مبدأ الضرب الصفري"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   },
   {
    "q": "إزاي تتأكد إن الحل صح؟",
    "o": [
     "تعوّض بالجذر في المعادلة الأصلية",
     "تقسم على a",
     "تضرب الحلين في بعض",
     "تجمع a+b+c"
    ],
    "a": 0,
    "w": "التعويض لازم يطلّع صفر.",
    "topic": [
     "التحقق بالتعويض"
    ],
    "src": "bank",
    "ref": "files/mathematics/exercises.pdf"
   }
  ],
  "01": [
   {
    "q": "الفرق بين التعبير والمعادلة؟",
    "o": [
     "التعبير مافيهوش يساوي والمعادلة فيها",
     "مفيش فرق",
     "المعادلة أطول",
     "التعبير فيه يساوي"
    ],
    "a": 0,
    "w": "2x+7 تعبير، 2x+7=15 معادلة.",
    "topic": [
     "تعبير ومعادلة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "في 4x² − 3x + 7 الحدود هي…",
    "o": [
     "4x² و −3x و 7",
     "4 و 3 و 7",
     "x² و x",
     "4x و 3x"
    ],
    "a": 0,
    "w": "الحدود مفصولة بـ + و−.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "المعامل في −3x هو…",
    "o": [
     "3",
     "−3",
     "x",
     "1"
    ],
    "a": 1,
    "w": "المعامل بيشمل الإشارة.",
    "topic": [
     "فك الأقواس"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "2(3x + 4) بتساوي؟",
    "o": [
     "6x + 4",
     "6x + 8",
     "5x + 8",
     "6x + 12"
    ],
    "a": 1,
    "w": "توزيع الضرب.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "الحدود المتشابهة في 3x + 5x هي…",
    "o": [
     "3x و5x",
     "3 و5",
     "x و5",
     "مفيش حدود متشابهة"
    ],
    "a": 0,
    "w": "الحدود المتشابهة ليها نفس المتغير ونفس الأس، فبنجمعها: 8x.",
    "topic": [
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "قيمة 2x² − 3x + 1 عند x = 2؟",
    "o": [
     "3",
     "5",
     "1",
     "7"
    ],
    "a": 0,
    "w": "2(4) − 6 + 1 = 3.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "فك: 5 − 2(x − 1)؟",
    "o": [
     "7 − 2x",
     "3 − 2x",
     "3x",
     "7x"
    ],
    "a": 0,
    "w": "5 − 2x + 2 = 7 − 2x.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "درجة التعبير 4x³ − x + 9؟",
    "o": [
     "3",
     "1",
     "4",
     "9"
    ],
    "a": 0,
    "w": "درجة التعبير هي أكبر أس للمتغير.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   },
   {
    "q": "فك: (x + 2)(x − 3)؟",
    "o": [
     "x² − x − 6",
     "x² + x − 6",
     "x² − 6",
     "x² − 5x − 6"
    ],
    "a": 0,
    "w": "x² − 3x + 2x − 6 = x² − x − 6.",
    "topic": [
     "تعبير ومعادلة",
     "الحدود المتشابهة"
    ],
    "src": "bank",
    "ref": "files/mathematics/01-lecture-1.pdf"
   }
  ],
  "02": [
   {
    "q": "مستطيل طوله x+3 وعرضه x. محيطه؟",
    "o": [
     "4x+6",
     "2x+3",
     "4x+3",
     "x²+3x"
    ],
    "a": 0,
    "w": "المحيط = 2((x+3)+x) = 2(2x+3) = 4x+6.",
    "topic": [
     "إعادة بناء التعبير"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "نفس المستطيل، لو العرض بقى 2x. المحيط الجديد؟",
    "o": [
     "6x+6",
     "8x+6",
     "4x+6",
     "2x+6"
    ],
    "a": 0,
    "w": "2((x+3)+2x) = 2(3x+3) = 6x+6.",
    "topic": [
     "إعادة بناء التعبير"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "لو العرض بقى 2x، هل المحيط الجديد = 2 × المحيط القديم؟",
    "o": [
     "أيوه دايمًا",
     "لأ — لازم نعيد الحساب بالأبعاد الجديدة",
     "أيوه بس لو الطول ثابت",
     "مش بنعرف"
    ],
    "a": 1,
    "w": "التغيير في بعد واحد مش بيضرب التعبير كله في نفس المعامل.",
    "topic": [
     "إعادة بناء التعبير"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "أول خطوة لما بعد يتغير في الشكل؟",
    "o": [
     "نحدد الأبعاد اللي اتغيرت",
     "نضرب التعبير القديم في 2",
     "نقسم على x",
     "نعوّض x = 1"
    ],
    "a": 0,
    "w": "تحديد الأبعاد اللي اتغيرت أول خطوة، وبعدها التعويض والحساب والتبسيط.",
    "topic": [
     "إعادة بناء التعبير"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "مساحة مستطيل طوله x+3 وعرضه x؟",
    "o": [
     "x²+3x",
     "2x+3",
     "4x+6",
     "x²+3"
    ],
    "a": 0,
    "w": "المساحة = x(x+3) = x²+3x.",
    "topic": [
     "المحيط والمساحة"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "نفس المستطيل، لو العرض بقى 2x. المساحة الجديدة؟",
    "o": [
     "2x²+6x",
     "x²+6x",
     "2x²+3x",
     "4x+6"
    ],
    "a": 0,
    "w": "2x(x+3) = 2x²+6x.",
    "topic": [
     "المحيط والمساحة"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "مربع ضلعه x، محيطه 4x. لو الضلع بقى x+2، المحيط؟",
    "o": [
     "4x+8",
     "4x+2",
     "x²+8",
     "8x+4"
    ],
    "a": 0,
    "w": "4(x+2) = 4x+8.",
    "topic": [
     "المحاضرة الثانية"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "أي واحدة من أخطاء الجبر الشائعة؟",
    "o": [
     "جمع حدود مش متشابهة",
     "استخدام الأقواس",
     "كتابة الخطوات",
     "التبسيط في الآخر"
    ],
    "a": 0,
    "w": "زي 2x+3 = 5x — الحدود دي مش متشابهة.",
    "topic": [
     "أخطاء الجبر الشائعة"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "بسّط 2((x+3)+2x).",
    "o": [
     "6x+6",
     "4x+6",
     "6x+3",
     "3x+6"
    ],
    "a": 0,
    "w": "جوه الأقواس: 3x+3، وبعدين ×2 = 6x+6.",
    "topic": [
     "المحاضرة الثانية"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   },
   {
    "q": "نسيان حد وقت الضرب بيعمل إيه؟",
    "o": [
     "بيطلع نتيجة ناقصة",
     "مفيش تأثير",
     "بيصلّح الإشارة",
     "بيحوّل السؤال"
    ],
    "a": 0,
    "w": "(x+2)(x+3) = x²+5x+6 — لو نسيت حد هتطلع غلط.",
    "topic": [
     "فك الأقواس"
    ],
    "src": "bank",
    "ref": "files/mathematics/02-lecture-2.pdf"
   }
  ],
  "03": [
   {
    "q": "الصيغة العامة للمعادلة التربيعية؟",
    "o": [
     "ax² + bx + c = 0",
     "ax + b = 0",
     "ax³ + b = 0",
     "x² = y"
    ],
    "a": 0,
    "w": "بشرط a ≠ 0.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "المميز (Discriminant) هو…",
    "o": [
     "b² − 4ac",
     "−b/2a",
     "c/a",
     "b + c"
    ],
    "a": 0,
    "w": "بيحدد نوع الجذور.",
    "topic": [
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "لو المميز سالب، الجذور…",
    "o": [
     "حقيقية ومختلفة",
     "حقيقية ومتساوية",
     "مش حقيقية (معقدة)",
     "مفيش معادلة"
    ],
    "a": 2,
    "w": "b²−4ac < 0 يعني مفيش جذور حقيقية.",
    "topic": [
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "من طرق حل التربيعية…",
    "o": [
     "التحليل، إكمال المربع، القانون، الرسم",
     "القسمة المطولة بس",
     "الضرب في 10",
     "التفاضل"
    ],
    "a": 0,
    "w": "أربع طرق أساسية.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "في 3x² + 2x − 1 = 0، المميز بيساوي؟",
    "o": [
     "16",
     "4",
     "−8",
     "12"
    ],
    "a": 0,
    "w": "b² − 4ac = 4 − 4(3)(−1) = 16.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "لو المميز = صفر، المعادلة ليها…",
    "o": [
     "حل واحد مكرر",
     "حلين مختلفين",
     "مفيش حلول حقيقية",
     "عدد لا نهائي من الحلول"
    ],
    "a": 0,
    "w": "مميز صفر يعني جذر حقيقي واحد مكرر.",
    "topic": [
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "حل x² − 5x + 6 = 0؟",
    "o": [
     "x = 2 أو x = 3",
     "x = −2 أو x = −3",
     "x = 1 أو x = 6",
     "x = 5 أو x = 6"
    ],
    "a": 0,
    "w": "(x−2)(x−3) = 0.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "مجموع جذري x² − 5x + 6 = 0؟",
    "o": [
     "5",
     "−5",
     "6",
     "−6"
    ],
    "a": 0,
    "w": "المجموع = −b/a = 5، والحاصل = c/a = 6.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   },
   {
    "q": "حاصل ضرب جذري x² − 5x + 6 = 0؟",
    "o": [
     "6",
     "5",
     "−6",
     "−5"
    ],
    "a": 0,
    "w": "الحاصل = c/a = 6.",
    "topic": [
     "معادلة تربيعية",
     "المميز"
    ],
    "src": "bank",
    "ref": "files/mathematics/03-quadratic-equations.pdf"
   }
  ],
  "04": [
   {
    "q": "المتجه (Vector) بيتميز بـ…",
    "o": [
     "مقدار واتجاه",
     "مقدار بس",
     "اتجاه بس",
     "رقم عادي"
    ],
    "a": 0,
    "w": "الاتنين مع بعض.",
    "topic": [
     "متجه"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "مقدار المتجه (3,4)؟",
    "o": [
     "5",
     "7",
     "12",
     "1"
    ],
    "a": 0,
    "w": "√(9+16) = 5.",
    "topic": [
     "متجه"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "جمع متجهين بيتم بـ…",
    "o": [
     "جمع المركبات المتناظرة",
     "ضرب المركبات",
     "طرح المقدارين",
     "القسمة"
    ],
    "a": 0,
    "w": "(x1+x2, y1+y2).",
    "topic": [
     "متجه",
     "المقدار"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "الضرب القياسي (Dot Product) بين متجهين متعامدين؟",
    "o": [
     "صفر",
     "واحد",
     "مقدار الأول",
     "لا نهائي"
    ],
    "a": 0,
    "w": "cos 90 = 0 فالناتج صفر.",
    "topic": [
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "t": "tf",
    "q": "المتجه (3,4) مقداره 7.",
    "o": [
     "صح",
     "خطأ"
    ],
    "a": 1,
    "w": "المقدار √(9+16) = 5.",
    "topic": [
     "المقدار"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "مقدار المتجه (6, 8)؟",
    "o": [
     "10",
     "14",
     "48",
     "7"
    ],
    "a": 0,
    "w": "√(36+64) = 10.",
    "topic": [
     "متجه"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "الضرب القياسي (1,2)·(3,4)؟",
    "o": [
     "11",
     "10",
     "7",
     "(3,8)"
    ],
    "a": 0,
    "w": "1×3 + 2×4 = 11.",
    "topic": [
     "متجه",
     "المقدار"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "ضرب متجه في عدد سالب بيعمل إيه؟",
    "o": [
     "بيغيّر طوله واتجاهه",
     "بيغيّر طوله بس",
     "مبيعملش حاجة",
     "بيخليه صفر"
    ],
    "a": 0,
    "w": "الضرب في عدد سالب بيعكس الاتجاه.",
    "topic": [
     "فك الأقواس"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "متجه الوحدة (Unit vector) طوله؟",
    "o": [
     "1",
     "0",
     "2",
     "بيساوي المتجه نفسه"
    ],
    "a": 0,
    "w": "متجه الوحدة طوله 1 وبيوصف الاتجاه بس.",
    "topic": [
     "متجه"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   },
   {
    "q": "طرح المتجهين (5,3) − (2,1)؟",
    "o": [
     "(3,2)",
     "(7,4)",
     "(3,4)",
     "(2,3)"
    ],
    "a": 0,
    "w": "بنطرح المركبات المتناظرة: 5−2 و3−1.",
    "topic": [
     "متجه",
     "المقدار"
    ],
    "src": "bank",
    "ref": "files/mathematics/04-vectors.pdf"
   }
  ],
  "08": [
   {
    "q": "طريقة جاوس بتحوّل المصفوفة الموسّعة لإيه؟",
    "o": [
     "شكل مثلثي (echelon) ثم تعويض",
     "مصفوفة صفرية",
     "مصفوفة الوحدة",
     "كسر عشري"
    ],
    "a": 0,
    "w": "عمليات الصفوف ثم الرجوع بالتعويض.",
    "topic": [
     "الحذف بطريقة جاوس"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "لو ظهر صف 0 = 5 فالنظام؟",
    "o": [
     "مفيش حل",
     "حل وحيد",
     "حلول لا نهائية",
     "x=5"
    ],
    "a": 0,
    "w": "نظام غير متسق.",
    "topic": [
     "اتساق النظام"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "عمليات الصفوف المسموحة تشمل؟",
    "o": [
     "جمع مضاعف صف على صف تاني",
     "ضرب عمود في عمود",
     "حذف صف عشوائي",
     "تغيير المتغيرات"
    ],
    "a": 0,
    "w": "جمع/طرح/ضرب صف بمقدار.",
    "topic": [
     "الحذف بطريقة جاوس"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "قبل الحل لازم نتأكد إن؟",
    "o": [
     "النظام متسق",
     "المصفوفة مربعة",
     "كل الأرقام موجبة",
     "عدد المعادلات = 2"
    ],
    "a": 0,
    "w": "الاتساق أولًا.",
    "topic": [
     "صيغة المصفوفة"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "في الحذف بجاوس، لو ظهر صف (0 0 0 | 0) معناه؟",
    "o": [
     "حلول لا نهائية",
     "مفيش حل",
     "حل وحيد",
     "خطأ في الحساب"
    ],
    "a": 0,
    "w": "0 = 0 صف صحيح دايمًا، فبيبقى فيه متغير حر.",
    "topic": [
     "اتساق النظام"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "عمليات الصفوف المسموحة بتحافظ على…",
    "o": [
     "نفس حلول النظام",
     "نفس شكل المصفوفة",
     "نفس المحدد دايمًا",
     "نفس عدد الأعمدة"
    ],
    "a": 0,
    "w": "العمليات دي بتغيّر الشكل بس مش مجموعة الحل.",
    "topic": [
     "الحذف بطريقة جاوس"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "بعد الشكل المثلثي بنكمل بـ…",
    "o": [
     "التعويض العكسي (back substitution)",
     "الضرب في المقلوب",
     "الجمع العادي",
     "القسمة على صفر"
    ],
    "a": 0,
    "w": "بنطلع من آخر متغير ونرجع لفوق.",
    "topic": [
     "التحقق بالتعويض"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "لو النظام 3 معادلات في 3 مجاهيل ومحدد المعاملات ≠ 0؟",
    "o": [
     "حل وحيد",
     "مفيش حل",
     "حلول لا نهائية",
     "حلين"
    ],
    "a": 0,
    "w": "محدد غير صفر يعني النظام متسق ومستقل.",
    "topic": [
     "اتساق النظام"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   },
   {
    "q": "نظام متسق (consistent) معناه؟",
    "o": [
     "عنده حل واحد على الأقل",
     "مفيش حل",
     "معادلاته متساوية",
     "مجهوله واحد"
    ],
    "a": 0,
    "w": "المتسق عنده حل، والمتناقض مفيش.",
    "topic": [
     "اتساق النظام"
    ],
    "src": "bank",
    "ref": "files/mathematics/08-matrices-part-4.pdf"
   }
  ],
  "09": [
   {
    "q": "√−9 بيساوي؟",
    "o": [
     "3",
     "−3",
     "3i",
     "مش موجود"
    ],
    "a": 2,
    "w": "i = √−1 فـ √−9 = 3i.",
    "topic": [
     "مجموعات الأعداد",
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "أي عدد ده غير نسبي؟",
    "o": [
     "2/3",
     "−5",
     "√2",
     "0.25"
    ],
    "a": 2,
    "w": "√2 مش نسبة بين عددين صحيحين.",
    "topic": [
     "مجموعات الأعداد",
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "العدد المركب 2 + 3i: الجزء التخيلي؟",
    "o": [
     "2",
     "3",
     "3i",
     "5"
    ],
    "a": 1,
    "w": "a + bi: الجزء التخيلي هو b = 3.",
    "topic": [
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "المجموعات بالترتيب من الأصغر للأكبر؟",
    "o": [
     "N ⊂ I ⊂ Q ⊂ R",
     "R ⊂ Q ⊂ I ⊂ N",
     "Q ⊂ N ⊂ R",
     "I ⊂ N ⊂ Q"
    ],
    "a": 0,
    "w": "كل مجموعة بتشمل اللي قبلها.",
    "topic": [
     "مجموعات الأعداد"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "i² بتساوي؟",
    "o": [
     "−1",
     "1",
     "i",
     "0"
    ],
    "a": 0,
    "w": "i هو جذر −1، فمربعه −1.",
    "topic": [
     "مجموعات الأعداد",
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "(2 + 3i) + (1 − 4i)؟",
    "o": [
     "3 − i",
     "3 + 7i",
     "1 + i",
     "3 + i"
    ],
    "a": 0,
    "w": "بنجمع الأجزاء الحقيقية والتخيلية لوحدها.",
    "topic": [
     "صيغة المصفوفة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "مقياس العدد المركب 3 + 4i؟",
    "o": [
     "5",
     "7",
     "25",
     "1"
    ],
    "a": 0,
    "w": "√(9+16) = 5.",
    "topic": [
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "المرافق (conjugate) لـ 2 + 3i؟",
    "o": [
     "2 − 3i",
     "−2 + 3i",
     "−2 − 3i",
     "3 + 2i"
    ],
    "a": 0,
    "w": "المرافق بيغيّر إشارة الجزء التخيلي بس.",
    "topic": [
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   },
   {
    "q": "(2 + 3i)(1 − 4i)؟",
    "o": [
     "14 − 5i",
     "2 − 12i",
     "14 + 5i",
     "−10 − 5i"
    ],
    "a": 0,
    "w": "2 − 8i + 3i − 12i² = 14 − 5i.",
    "topic": [
     "مجموعات الأعداد",
     "الأعداد المركبة"
    ],
    "src": "bank",
    "ref": "files/mathematics/09-lecture-9.pdf"
   }
  ],
  "07": [
   {
    "q": "النظام الخطي بصيغة المصفوفات بيتكتب إزاي؟",
    "o": [
     "AX = B",
     "A + X = B",
     "X = A + B",
     "AB = X"
    ],
    "a": 0,
    "w": "المعاملات في A والمجاهيل في X والثوابت في B.",
    "topic": [
     "صيغة المصفوفة"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "حل النظام بطريقة المقلوب؟",
    "o": [
     "X = A⁻¹B",
     "X = AB⁻¹",
     "X = B⁻¹A",
     "X = A/B"
    ],
    "a": 0,
    "w": "بنضرب من الشمال في A⁻¹.",
    "topic": [
     "طريقة المقلوب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "إمتى طريقة المقلوب متشتغلش؟",
    "o": [
     "لما محدد A = صفر",
     "لما B أصفار",
     "لما n = 3",
     "لما A مصفوفة وحدة"
    ],
    "a": 0,
    "w": "مفيش مقلوب لو المحدد صفر.",
    "topic": [
     "طريقة المقلوب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "ضرب المصفوفات AB = BA؟",
    "o": [
     "دايمًا",
     "مش بالضرورة، الترتيب بيفرق",
     "أبدًا",
     "لو المصفوفتين مربعتين"
    ],
    "a": 1,
    "w": "الضرب مش تبديلي.",
    "topic": [
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "محدد المصفوفة [[2,3],[1,4]]؟",
    "o": [
     "5",
     "11",
     "8",
     "3"
    ],
    "a": 0,
    "w": "ad − bc = 8 − 3 = 5.",
    "topic": [
     "صيغة المصفوفة",
     "طريقة المقلوب",
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "المصفوفة مالهاش مقلوب لو المحدد…",
    "o": [
     "بيساوي صفر",
     "بيساوي 1",
     "موجب",
     "سالب"
    ],
    "a": 0,
    "w": "المحدد صفر يعني المصفوفة شاذة (singular) وملهاش مقلوب.",
    "topic": [
     "طريقة المقلوب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "المصفوفة identity في الضرب بتعمل إيه؟",
    "o": [
     "بتسيب المصفوفة زي ما هي",
     "بتحوّلها لصفر",
     "بتعكسها",
     "بتمسحها"
    ],
    "a": 0,
    "w": "A × I = A، زي الضرب في 1.",
    "topic": [
     "صيغة المصفوفة",
     "طريقة المقلوب",
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "مقلوب [[2,3],[1,4]] بيتضرب في…",
    "o": [
     "1/5",
     "1/11",
     "5",
     "0"
    ],
    "a": 0,
    "w": "مقلوب 2×2 = 1/(ad−bc) × [[d,−b],[−c,a]].",
    "topic": [
     "صيغة المصفوفة",
     "طريقة المقلوب",
     "ترتيب الضرب"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   },
   {
    "q": "النظام AX = B ليه حل واحد لما…",
    "o": [
     "محدد A ≠ 0",
     "محدد A = 0",
     "B = 0",
     "A مصفوفة صفر"
    ],
    "a": 0,
    "w": "محدد غير صفر يعني A قابلة للعكس والحل وحيد.",
    "topic": [
     "صيغة المصفوفة"
    ],
    "src": "bank",
    "ref": "files/mathematics/07-matrices-part-3.pdf"
   }
  ]
 },
 "english": {
  "12": [
   {
    "q": "She ____ here since 2019.",
    "o": [
     "works",
     "is working",
     "has worked",
     "worked"
    ],
    "a": 2,
    "w": "since 2019 مع المضارع التام: has worked.",
    "topic": [
     "المضارع البسيط",
     "المضارع المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "Look! The bus ____.",
    "o": [
     "comes",
     "is coming",
     "came",
     "has come"
    ],
    "a": 1,
    "w": "Look! علامة على حدث بيحصل دلوقتي → مضارع مستمر.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "Water ____ at 100°C.",
    "o": [
     "boil",
     "is boiling",
     "boils",
     "boiled"
    ],
    "a": 2,
    "w": "حقيقة علمية → مضارع بسيط، ومع it بنضيف s.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "I ____ this book three times.",
    "o": [
     "read",
     "am reading",
     "have read",
     "was reading"
    ],
    "a": 2,
    "w": "عدد مرات لحد دلوقتي → مضارع تام: have read.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "The ____ toys are everywhere.",
    "o": [
     "childrens",
     "children’s",
     "childrens’",
     "childs"
    ],
    "a": 1,
    "w": "children جمع شاذ، فالملكية بتبقى children’s.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "The dog wagged ____ tail.",
    "o": [
     "it’s",
     "its",
     "his’s",
     "it"
    ],
    "a": 1,
    "w": "its = ملكية، و it’s = it is.",
    "topic": [
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "They ____ to the cinema yesterday.",
    "o": [
     "go",
     "goes",
     "went",
     "gone"
    ],
    "a": 2,
    "w": "yesterday → ماضي بسيط، و go شاذة بتبقى went.",
    "topic": [
     "الماضي البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "While we ____ dinner, the phone rang.",
    "o": [
     "have",
     "were having",
     "had",
     "are having"
    ],
    "a": 1,
    "w": "حدث كان مستمر واتقطع → ماضي مستمر: were having.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "He asked me ____ I had finished the report.",
    "o": [
     "that",
     "if",
     "what",
     "which"
    ],
    "a": 1,
    "w": "سؤال غير مباشر إجابته نعم/لا → if أو whether.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "Could you tell me where ____?",
    "o": [
     "is the lab",
     "the lab is",
     "does the lab",
     "the lab does"
    ],
    "a": 1,
    "w": "السؤال غير المباشر بترتيب الجملة العادية: the lab is.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "This is ____ book, not mine.",
    "o": [
     "Ahmed",
     "Ahmed’s",
     "Ahmeds",
     "of Ahmed"
    ],
    "a": 1,
    "w": "شخص + ’s للملكية.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "I’m interested ____ artificial intelligence.",
    "o": [
     "on",
     "at",
     "in",
     "for"
    ],
    "a": 2,
    "w": "الصح: interested in.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "The dataset ____ analysed before the model was trained.",
    "o": [
     "is",
     "was",
     "were",
     "be"
    ],
    "a": 1,
    "w": "The dataset مفرد → was. (data ممكن تيجي جمع في الكتابة الأكاديمية، فالسؤال بيستخدم dataset عشان تبقى فيه إجابة واحدة واضحة.)",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "She works ____ a network administrator.",
    "o": [
     "like",
     "as",
     "such",
     "how"
    ],
    "a": 1,
    "w": "as = بصفة/كوظيفة.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "If the data ____ incomplete, the prediction will be wrong.",
    "o": [
     "is",
     "are",
     "will be",
     "was"
    ],
    "a": 0,
    "w": "شرط من النوع الأول: if + مضارع بسيط، والنتيجة will.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "He didn’t use to ____ late.",
    "o": [
     "worked",
     "working",
     "work",
     "works"
    ],
    "a": 2,
    "w": "بعد didn’t use to بنستخدم المصدر: work.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "The lecture was ____ boring that half the class slept.",
    "o": [
     "so",
     "such",
     "very",
     "too"
    ],
    "a": 0,
    "w": "so + صفة + that.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "It was ____ interesting lecture that I took notes.",
    "o": [
     "so",
     "such an",
     "such",
     "very"
    ],
    "a": 1,
    "w": "such a/an + صفة + اسم.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "I ____ my email when the system crashed.",
    "o": [
     "checked",
     "was checking",
     "have checked",
     "check"
    ],
    "a": 1,
    "w": "حدث مستمر اتقطع → ماضي مستمر.",
    "topic": [
     "ماضي اتقطع بحدث"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "Have you finished the assignment ____?",
    "o": [
     "yet",
     "already",
     "still",
     "ever"
    ],
    "a": 0,
    "w": "في السؤال بنستخدم yet في الآخر.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "في المضارع البسيط مع he/she/it بنضيف s للفعل.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: He studies every day.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "بنستخدم المضارع المستمر مع الأفعال الحالة زي know و want.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: أفعال الحالة مش بتاخد ing عادةً.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "كلمة its معناها it is.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: it’s هي it is، و its ملكية.",
    "topic": [
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "جمع child هو childs.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: children.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "بنستخدم ’s مع الأشياء زي the back of the bus.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: مع الأشياء بنستخدم of غالبًا.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "بعد العبارة المؤدبة Could you tell me بنستخدم ترتيب السؤال العادي (فعل قبل فاعل).",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: بنرجع لترتيب الجملة العادية: فاعل ثم فعل.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "في الماضي التام بنستخدم had + التصريف الثالث.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: had saved / had left.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "so بتتخدم قبل اسم، و such قبل صفة بس.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: so + صفة/ظرف، و such + اسم (غالبًا مع صفة).",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "hardly معناها «بجهد كبير».",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: hardly = تقريبًا مش/بالكاد، و hard = بجهد.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "actually معناها «حاليًا/دلوقتي».",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: actually = في الحقيقة، و at the moment = دلوقتي.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "arrive in بتتخدم مع المدن والدول.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: arrive in Cairo، و arrive at the airport.",
    "topic": [
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "dependent on هي التركيبة الصح مع depend.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: depend on.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "النبر في الأسماء ذات المقطعين غالبًا على المقطع الأول.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: REcord (اسم) و reCORD (فعل).",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "صوت الـ-s في watches بيتنطق /s/.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: /ɪz/.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "ship و sheep نفس النطق.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: /ʃɪp/ قصيرة و /ʃiːp/ طويلة.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "الكتابة الأكاديمية بتستخدم الاختصارات زي can’t و don’t.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: بنكتب cannot و do not.",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "في الكتابة الأكاديمية بنكتب «I think that» قبل كل رأي.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: الأسلوب الأكاديمي موضوعي، بنذكر الحقيقة مباشرة.",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "برامج IT بتُستخدم لتطوير وإدارة الأنظمة والشبكات وقواعد البيانات.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: Windows و Linux و Visual Studio أمثلة.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "Excel و Photoshop أمثلة على برامج IT.",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 1,
    "w": "غلط: دي برامج غير IT بتخدم المستخدم النهائي.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "monitor معناها «يراقب ويتابع».",
    "o": [
     "صح",
     "غلط"
    ],
    "a": 0,
    "w": "صح: monitor = watch and check.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "maintain = ؟",
    "o": [
     "يبيع",
     "يحافظ على",
     "يحذف",
     "يطبع"
    ],
    "a": 1,
    "w": "maintain = keep working well.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "end user = ؟",
    "o": [
     "مسؤول الشبكة",
     "المستخدم النهائي",
     "مبرمج النظام",
     "مدير الشركة"
    ],
    "a": 1,
    "w": "end user = اللي بيستخدم البرنامج في شغله.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "analyze = ؟",
    "o": [
     "يفحص ويحلل",
     "يخفي",
     "يشتري",
     "يوقف"
    ],
    "a": 0,
    "w": "analyze = examine carefully.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "accurately = ؟",
    "o": [
     "بسرعة",
     "بدقة",
     "بصوت عالي",
     "بالمجان"
    ],
    "a": 1,
    "w": "accurately = correctly / بدقة.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "divide = ؟",
    "o": [
     "يجمع",
     "يقسّم",
     "يبيع",
     "يكتب"
    ],
    "a": 1,
    "w": "divide = separate.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "related = ؟",
    "o": [
     "منفصل",
     "مرتبط",
     "قديم",
     "غالي"
    ],
    "a": 1,
    "w": "related = connected.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "major = ؟",
    "o": [
     "صغير",
     "أساسي/كبير",
     "سريع",
     "رخيص"
    ],
    "a": 1,
    "w": "major = important.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "operating system = ؟",
    "o": [
     "برنامج رسم",
     "نظام التشغيل",
     "كارت شاشة",
     "كابل شبكة"
    ],
    "a": 1,
    "w": "زي Windows و Linux.",
    "topic": [
     "برامج IT وغير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "framework = ؟",
    "o": [
     "إطار عمل",
     "شاشة",
     "ماوس",
     "راوتر"
    ],
    "a": 0,
    "w": "framework = إطار عمل للبناء عليه.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "database = ؟",
    "o": [
     "قاعدة بيانات",
     "لوحة مفاتيح",
     "طابعة",
     "سماعة"
    ],
    "a": 0,
    "w": "database = مكان تخزين البيانات منظم.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "update = ؟",
    "o": [
     "يحدّث",
     "يوقف",
     "يبيع",
     "يخفي"
    ],
    "a": 0,
    "w": "update = يحدّث لنسخة أحدث.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "back up = ؟",
    "o": [
     "ياخد نسخة احتياطية",
     "يحذف كل حاجة",
     "يشغّل الفيروس",
     "يفصل الكهربا"
    ],
    "a": 0,
    "w": "back up = نسخة احتياطية.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "إيه نطق كلمة record لما تكون فعل (يسجّل)؟",
    "o": [
     "/ˈrekɔːd/ — النبر على الأول",
     "/rɪˈkɔːd/ — النبر على التاني",
     "نفس نطق الاسم",
     "/rekord/ بالسكون"
    ],
    "a": 1,
    "w": "الفعل النبر على المقطع التاني: reCORD.",
    "topic": [
     "تشديد المقطع"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "إيه الفرق بين full و fool؟",
    "o": [
     "مفيش فرق",
     "full قصيرة /fʊl/ و fool طويلة /fuːl/",
     "full للجمع بس",
     "fool اسم بس"
    ],
    "a": 1,
    "w": "الفرق في طول الصوت.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "صوت الـ-s في books بيتنطق إيه؟",
    "o": [
     "/z/",
     "/s/",
     "/ɪz/",
     "مش بيتنطق"
    ],
    "a": 1,
    "w": "بعد صوت مهموس → /s/.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "صوت الـ-s في keys بيتنطق إيه؟",
    "o": [
     "/s/",
     "/z/",
     "/ɪz/",
     "/t/"
    ],
    "a": 1,
    "w": "بعد صوت مجهور → /z/.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "إيه الكلمة اللي النبر فيها على المقطع التاني؟",
    "o": [
     "TAble",
     "aDDRESS",
     "PICture",
     "DOCtor"
    ],
    "a": 1,
    "w": "address النبر على التاني: /əˈdres/.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "prepositions: I’m good ____ maths.",
    "o": [
     "in",
     "at",
     "on",
     "of"
    ],
    "a": 1,
    "w": "good at.",
    "topic": [
     "امتحان تجريبي على شكل الفاينل — ٦٠ سؤال"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "prepositions: It depends ____ the data quality.",
    "o": [
     "of",
     "on",
     "in",
     "for"
    ],
    "a": 1,
    "w": "depend on.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "indirect question: Do you know ____?",
    "o": [
     "what time is it",
     "what time it is",
     "what time does it",
     "is what time"
    ],
    "a": 1,
    "w": "ترتيب الجملة العادية بعد العبارة المؤدبة.",
    "topic": [
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   }
  ],
  "04": [
   {
    "q": "إيه الفرق بين ship و sheep؟",
    "o": [
     "مفيش فرق في النطق",
     "ship قصيرة /ʃɪp/ و sheep طويلة /ʃiːp/",
     "ship للجمع",
     "sheep فعل"
    ],
    "a": 1,
    "w": "الفرق في طول الصوت: /ɪ/ قصير و /iː/ طويل.",
    "topic": [
     "تشديد المقطع",
     "تغيّر التشديد"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "صوت الـ-s في watches بيتنطق إيه؟",
    "o": [
     "/s/",
     "/z/",
     "/ɪz/",
     "مش بيتنطق"
    ],
    "a": 2,
    "w": "بعد s, z, ch, sh, x بنضيف صوت /ɪz/.",
    "topic": [
     "تشديد المقطع",
     "تغيّر التشديد"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "record (اسم) النبر فيه على أنهي مقطع؟",
    "o": [
     "الأول: REcord",
     "التاني: reCORD",
     "الاتنين",
     "مفيش نبر"
    ],
    "a": 0,
    "w": "الأسماء غالبًا النبر على المقطع الأول.",
    "topic": [
     "تشديد المقطع"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "إيه الصوت اللي في آخر كلمة keys؟",
    "o": [
     "/s/",
     "/z/",
     "/ɪz/",
     "/t/"
    ],
    "a": 1,
    "w": "بعد صوت مجهور زي ee بننطق /z/.",
    "topic": [
     "تشديد المقطع",
     "تغيّر التشديد"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "صوت الـ-s في books؟",
    "o": [
     "/z/",
     "/s/",
     "/ɪz/",
     "/d/"
    ],
    "a": 1,
    "w": "بعد صوت مهموس زي k بننطق /s/.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "PRE-sent (اسم) وpre-SENT (فعل) — الفرق بينهم إيه؟",
    "o": [
     "التشديد بس",
     "الحروف",
     "المعنى واحد",
     "النهاية"
    ],
    "a": 0,
    "w": "نفس الحروف، التشديد بس هو اللي بيغيّر النوع والمعنى.",
    "topic": [
     "تشديد المقطع",
     "تغيّر التشديد"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "التشديد الغلط بيعمل إيه؟",
    "o": [
     "مفيش تأثير",
     "بيخلي الكلام صعب الفهم",
     "بيغيّر اللغة",
     "بيبطّأ الكلام"
    ],
    "a": 1,
    "w": "حتى لو الحروف صح، التشديد الغلط بيلخبط اللي بيسمع.",
    "topic": [
     "تشديد المقطع"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "المقطع المشدد بيتنطق إزاي؟",
    "o": [
     "أضعف",
     "أقوى وأطول",
     "أسرع",
     "بيتشال"
    ],
    "a": 1,
    "w": "المقطع المشدد أعلى وأطول من الباقي.",
    "topic": [
     "تشديد المقطع"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "كلمة RE-cord (اسم) معناها إيه؟",
    "o": [
     "يسجّل",
     "تسجيل",
     "مسجّل",
     "تسجيلات"
    ],
    "a": 1,
    "w": "الاسم REcord = تسجيل، والفعل reCORD = يسجّل.",
    "topic": [
     "تغيّر التشديد"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   },
   {
    "q": "أي كلمة فعل وتشديدها في آخرها؟",
    "o": [
     "PREsent",
     "reCORD",
     "REcord",
     "RECord"
    ],
    "a": 1,
    "w": "الأفعال غالبًا التشديد على المقطع التاني.",
    "topic": [
     "تشديد المقطع"
    ],
    "src": "bank",
    "ref": "files/english-chinese/word-stress.pdf"
   }
  ],
  "05": [
   {
    "q": "إيه الشكل الصح للسؤال المؤدب؟",
    "o": [
     "Could you tell me where is the lab?",
     "Could you tell me where the lab is?",
     "Could you tell me where does the lab?"
    ],
    "a": 1,
    "w": "بعد العبارة المؤدبة بترتيب الجملة العادية.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "بنستخدم إيه في السؤال غير المباشر اللي إجابته نعم/لا؟",
    "o": [
     "that",
     "if / whether",
     "what",
     "which"
    ],
    "a": 1,
    "w": "if أو whether.",
    "topic": [
     "أسئلة نعم/لا",
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "في السؤال غير المباشر بنستخدم do/does/did؟",
    "o": [
     "أيوه دايمًا",
     "لأ، بنشيلهم",
     "بس في الماضي",
     "بس مع he"
    ],
    "a": 1,
    "w": "مفيش do/does/did جوه الجزء غير المباشر.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "إيه الصح: Do you know ___?",
    "o": [
     "what time is it",
     "what time it is",
     "what time does it"
    ],
    "a": 1,
    "w": "الفاعل قبل الفعل: what time it is.",
    "topic": [
     "أسئلة نعم/لا",
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "إيه من دول عبارة افتتاحية مؤدبة؟",
    "o": [
     "Tell me now",
     "Would you mind telling me",
     "You must tell me",
     "Say it"
    ],
    "a": 1,
    "w": "Would you mind telling me — مؤدبة.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "She likes coffee → السؤال الصح؟",
    "o": [
     "Does she like coffee?",
     "Do she likes coffee?",
     "She does like coffee?",
     "Is she like coffee?"
    ],
    "a": 0,
    "w": "مع she بنستخدم does والفعل يرجع للمصدر.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "They went to Cairo → السؤال الصح؟",
    "o": [
     "Where they went?",
     "Where did they go?",
     "Where do they went?",
     "Where did they went?"
    ],
    "a": 1,
    "w": "did + الفعل في المصدر.",
    "topic": [
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "أسئلة Yes/No بتبدأ بإيه؟",
    "o": [
     "فعل مساعد",
     "WH word",
     "اسم",
     "حرف جر"
    ],
    "a": 0,
    "w": "Do/Does/Did أو am/is/are.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "ترتيب سؤال WH الصح؟",
    "o": [
     "WH + مساعد + فاعل + فعل",
     "WH + فاعل + مساعد",
     "مساعد + WH + فاعل",
     "WH + فعل + فاعل"
    ],
    "a": 0,
    "w": "Where did they go؟",
    "topic": [
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   },
   {
    "q": "____ you like some tea? (عرض مؤدب)",
    "o": [
     "Would",
     "Do",
     "Are",
     "Did"
    ],
    "a": 0,
    "w": "Would you like… عرض مؤدب.",
    "topic": [
     "أسئلة نعم/لا",
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/question-formation.docx"
   }
  ],
  "01": [
   {
    "q": "Present Simple بنستخدمه لـ…",
    "o": [
     "حقائق وعادات متكررة",
     "حدث بيحصل دلوقتي بالظبط",
     "حدث انتهى",
     "خطة مستقبلية"
    ],
    "a": 0,
    "w": "روتين وحقائق: I study every day.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "Present Continuous بيتكوّن من…",
    "o": [
     "am/is/are + verb-ing",
     "do + verb",
     "have + verb",
     "will + verb"
    ],
    "a": 0,
    "w": "بيوصف حدث شغّال دلوقتي.",
    "topic": [
     "المضارع المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "He ___ to school every day.",
    "o": [
     "go",
     "goes",
     "going",
     "is go"
    ],
    "a": 1,
    "w": "مع he/she/it بنضيف s في المضارع البسيط.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "كلمة like: She ___ coffee.",
    "o": [
     "like",
     "likes",
     "liking",
     "is like"
    ],
    "a": 1,
    "w": "نفس قاعدة الإضافة s.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "t": "short",
    "q": "اكتب الفعل الصح: She ___ (like) coffee.",
    "answers": [
     "likes"
    ],
    "w": "مع she بنضيف s.",
    "topic": [
     "أسئلة نعم/لا",
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "She ____ coffee every morning.",
    "o": [
     "drinks",
     "is drinking",
     "drank",
     "drink"
    ],
    "a": 0,
    "w": "عادة متكررة → مضارع بسيط، ومع she بنضيف s.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "Listen! The phone ____.",
    "o": [
     "rings",
     "is ringing",
     "rang",
     "ring"
    ],
    "a": 1,
    "w": "حدث بيحصل دلوقتي → مضارع مستمر.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "مع he/she/it في المضارع البسيط بنعمل إيه؟",
    "o": [
     "بنضيف s للفعل",
     "بنضيف ing",
     "بنستخدم has",
     "مفيش تغيير"
    ],
    "a": 0,
    "w": "He works / She drinks — دايما s مع he/she/it.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "أي جملة صح؟",
    "o": [
     "She is drinking coffee now.",
     "She drinking coffee now.",
     "She is drink coffee now.",
     "She drinks coffee now yesterday."
    ],
    "a": 0,
    "w": "المستمر = am/is/are + فعل + ing.",
    "topic": [
     "المضارع المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   },
   {
    "q": "I ____ for a new laptop these days.",
    "o": [
     "look",
     "am looking",
     "looked",
     "looks"
    ],
    "a": 1,
    "w": "حاجة مؤقتة بتحصل الفترة دي → مضارع مستمر.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/present-tenses.pdf"
   }
  ],
  "02": [
   {
    "q": "Past Simple للنظامي بيتكوّن إزاي؟",
    "o": [
     "verb + ed",
     "will + verb",
     "is + ing",
     "have + verb"
    ],
    "a": 0,
    "w": "play → played، والحالات الشاذة زي go → went.",
    "topic": [
     "الماضي البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "They ___ to the cinema yesterday.",
    "o": [
     "go",
     "goes",
     "went",
     "going"
    ],
    "a": 2,
    "w": "yesterday علامة ماضي.",
    "topic": [
     "الماضي البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "Past Continuous بيتكوّن من…",
    "o": [
     "was/were + verb-ing",
     "did + verb",
     "has + verb",
     "will be"
    ],
    "a": 0,
    "w": "حدث كان مستمر في وقت ماضي.",
    "topic": [
     "الماضي المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "السؤال في الماضي البسيط بيبدأ بـ…",
    "o": [
     "Did",
     "Do",
     "Is",
     "Has"
    ],
    "a": 0,
    "w": "Did + المصدر.",
    "topic": [
     "أسئلة الاستفهام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "They ____ to the cinema yesterday.",
    "o": [
     "go",
     "went",
     "gone",
     "going"
    ],
    "a": 1,
    "w": "yesterday → ماضي بسيط، و go شاذة بتبقى went.",
    "topic": [
     "الماضي البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "I ____ when he called.",
    "o": [
     "studied",
     "was studying",
     "study",
     "have studied"
    ],
    "a": 1,
    "w": "حدث كان مستمر واتقطع → ماضي مستمر.",
    "topic": [
     "الماضي المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "الماضي البسيط للأفعال المنتظمة بيتكوّن إزاي؟",
    "o": [
     "بإضافة ed",
     "بإضافة ing",
     "بتغيير الحروف",
     "بـ had"
    ],
    "a": 0,
    "w": "work → worked، play → played.",
    "topic": [
     "الماضي التام",
     "الماضي البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "أي كلمة بتدل على ماضي بسيط؟",
    "o": [
     "now",
     "yesterday",
     "tomorrow",
     "every day"
    ],
    "a": 1,
    "w": "yesterday / ago / last week — كلمات دلالة الماضي.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "She ____ her homework two hours ago.",
    "o": [
     "finishes",
     "finished",
     "is finishing",
     "finish"
    ],
    "a": 1,
    "w": "ago → ماضي بسيط.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   },
   {
    "q": "While I was walking, I ____ an old friend.",
    "o": [
     "see",
     "saw",
     "was seeing",
     "seen"
    ],
    "a": 1,
    "w": "الحدث القصير اللي قطع المستمر بيبقى ماضي بسيط.",
    "topic": [
     "ماضي اتقطع بحدث"
    ],
    "src": "bank",
    "ref": "files/english-chinese/reading-listening-past-tenses.pdf"
   }
  ],
  "03": [
   {
    "q": "اختيار الملكية الصح: the book of Ahmed",
    "o": [
     "Ahmed's book",
     "Ahmed book's",
     "Ahmeds book",
     "book Ahmed's"
    ],
    "a": 0,
    "w": "'s للأشخاص.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "Possessive adjective مناسب: ___ name is Sara.",
    "o": [
     "She",
     "Her",
     "Hers",
     "She's"
    ],
    "a": 1,
    "w": "Her + اسم.",
    "topic": [
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "This pen is ___.",
    "o": [
     "my",
     "mine",
     "me",
     "I"
    ],
    "a": 1,
    "w": "mine ضمير ملكية مستقل.",
    "topic": [
     "إضافة 's",
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "جمع: the students' books معناها؟",
    "o": [
     "كتب طالب واحد",
     "كتب الطلاب",
     "كتاب الطلاب",
     "مفيش معنى"
    ],
    "a": 1,
    "w": "' بعد s للجمع.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "اختار الصح: ____ books are on the table. (الطلاب جمع)",
    "o": [
     "The students'",
     "The student's",
     "The students",
     "The students's"
    ],
    "a": 0,
    "w": "الجمع المنتهي بـ s بياخد ' بس.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "____ name is Sara, and she is my sister.",
    "o": [
     "Hers",
     "Her's",
     "She's",
     "Her"
    ],
    "a": 3,
    "w": "قبل الاسم بنستخدم صفة الملكية Her: Her name is Sara. (Hers بتيجي لوحدها في آخر الجملة، وShe’s = she is).",
    "topic": [
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "This book is ____.",
    "o": [
     "my",
     "mine",
     "me",
     "I"
    ],
    "a": 1,
    "w": "ضمير الملكية في آخر الجملة: mine.",
    "topic": [
     "إضافة 's",
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "ملكية شخص واحد: ____ car",
    "o": [
     "Ahmed's",
     "Ahmeds",
     "Ahmed",
     "Ahmed'"
    ],
    "a": 0,
    "w": "للمفرد بنضيف 's.",
    "topic": [
     "إضافة 's"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "أي واحدة صفة ملكية (possessive adjective)؟",
    "o": [
     "yours",
     "your",
     "you",
     "yourself"
    ],
    "a": 1,
    "w": "your + اسم. yours ضمير ملكية.",
    "topic": [
     "أسئلة نعم/لا"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   },
   {
    "q": "These are ____ books. (بتاعهم)",
    "o": [
     "their",
     "theirs",
     "them",
     "they"
    ],
    "a": 0,
    "w": "their + اسم، theirs لوحدها.",
    "topic": [
     "صفات الملكية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/possessive.pdf"
   }
  ],
  "06": [
   {
    "q": "We update the system regularly, but today we ____ a new program.",
    "o": [
     "install",
     "are installing",
     "installed",
     "installs"
    ],
    "a": 1,
    "w": "عادة مقابل دلوقتي → مضارع مستمر.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "They ____ their email when the messages appeared.",
    "o": [
     "accessed",
     "were accessing",
     "access",
     "have accessed"
    ],
    "a": 1,
    "w": "حدث مستمر اتقطع بحدث قصير → ماضي مستمر.",
    "topic": [
     "ماضي اتقطع بحدث"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "We ____ a copy before the disk failed.",
    "o": [
     "saved",
     "had saved",
     "save",
     "were saving"
    ],
    "a": 1,
    "w": "حاجة خلصت قبل حدث ماضي → ماضي تام (had + التصريف التالت).",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "الماضي التام بيتكوّن إزاي؟",
    "o": [
     "had + التصريف التالت",
     "have + ing",
     "was + التصريف التالت",
     "did + الفعل"
    ],
    "a": 0,
    "w": "had saved / had finished.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "He ____ the server every morning.",
    "o": [
     "checks",
     "is checking",
     "checked",
     "check"
    ],
    "a": 0,
    "w": "every morning → عادة → مضارع بسيط.",
    "topic": [
     "المضارع البسيط"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "Right now the technician ____ the network.",
    "o": [
     "fixes",
     "is fixing",
     "fixed",
     "fix"
    ],
    "a": 1,
    "w": "Right now → مضارع مستمر.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "لو السؤال عن عادة، نستخدم:",
    "o": [
     "مضارع بسيط",
     "مضارع مستمر",
     "ماضي بسيط",
     "ماضي تام"
    ],
    "a": 0,
    "w": "العادة → مضارع بسيط.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "While she was testing the app, the computer ____.",
    "o": [
     "crashes",
     "crashed",
     "was crashing",
     "crash"
    ],
    "a": 1,
    "w": "الحدث القصير اللي قطع المستمر → ماضي بسيط.",
    "topic": [
     "ماضي اتقطع بحدث",
     "المضارع المستمر"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "They ____ the update by 8 a.m.",
    "o": [
     "finished",
     "had finished",
     "finish",
     "were finishing"
    ],
    "a": 1,
    "w": "حاجة خلصت قبل وقت ماضي → ماضي تام.",
    "topic": [
     "الماضي التام"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   },
   {
    "q": "I ____ for the IT team since 2020.",
    "o": [
     "work",
     "am working",
     "have worked",
     "worked"
    ],
    "a": 2,
    "w": "since 2020 → مضارع تام.",
    "topic": [
     "عادة مقابل دلوقتي"
    ],
    "src": "bank",
    "ref": "files/english-chinese/conversations.pdf"
   }
  ],
  "07": [
   {
    "q": "في الكتابة الأكاديمية: can't تبقى إيه؟",
    "o": [
     "cannot",
     "can not't",
     "can’t زي ما هي",
     "cannot be"
    ],
    "a": 0,
    "w": "الأكاديمي بيمنع الاختصارات: can’t → cannot.",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "أي واحدة ممنوعة في الكتابة الأكاديمية؟",
    "o": [
     "الاختصارات والأمثال",
     "الأرقام",
     "الأمثلة",
     "المراجع"
    ],
    "a": 0,
    "w": "ممنوع الاختصارات والأمثال و«I think that».",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "الكتابة الأكاديمية لازم تكون:",
    "o": [
     "عامية",
     "رسمية ودقيقة وموضوعية",
     "طويلة",
     "مليانة رأي شخصي"
    ],
    "a": 1,
    "w": "رسمي، دقيق، واضح، مختصر، موضوعي، مترابط.",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "مراحل الذكاء الاصطناعي بتبدأ بإيه؟",
    "o": [
     "توقع",
     "جمع البيانات",
     "تحليل",
     "تدريب موديل"
    ],
    "a": 1,
    "w": "جمع البيانات → معالجة → تحليل/تدريب → توقع.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "بيانات مهيكلة زي:",
    "o": [
     "صور",
     "جداول",
     "فيديو",
     "صوت"
    ],
    "a": 1,
    "w": "structured = جداول وأعمدة منظمة.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "بيانات غير مهيكلة زي:",
    "o": [
     "جداول",
     "صور وفيديو وصوت",
     "أرقام في صفوف",
     "قوائم منظمة"
    ],
    "a": 1,
    "w": "unstructured = صور، فيديو، صوت.",
    "topic": [
     "الذكاء الاصطناعي والبيانات"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "Windows وLinux وVisual Studio دي برامج:",
    "o": [
     "IT",
     "غير IT",
     "مكتبية",
     "ترفيه"
    ],
    "a": 0,
    "w": "برامج IT للمتخصصين.",
    "topic": [
     "برامج IT وغير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "Word وExcel وPhotoshop دي برامج:",
    "o": [
     "IT",
     "غير IT",
     "نظام تشغيل",
     "شبكات"
    ],
    "a": 1,
    "w": "برامج غير IT بتخدم المستخدم النهائي.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "«I think that» في الكتابة الأكاديمية:",
    "o": [
     "مستحبة",
     "الأفضل تتشال وتتكتب بشكل موضوعي",
     "إجبارية",
     "ممنوعة في الكلام بس"
    ],
    "a": 1,
    "w": "الأكاديمي موضوعي ومبيبدأش بـ«أنا بفكر إن».",
    "topic": [
     "الكتابة الأكاديمية"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   },
   {
    "q": "اختيار صيغة الملف (format) بيعتمد على:",
    "o": [
     "لون الملف",
     "نوع البيانات والغرض منها",
     "حجم الشاشة",
     "اسم الملف"
    ],
    "a": 1,
    "w": "الصيغة بتتختار على حسب نوع البيانات واستخدامها.",
    "topic": [
     "الكتابة الأكاديمية",
     "الذكاء الاصطناعي والبيانات",
     "برامج IT وغير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/english-summary.pdf"
   }
  ],
  "08": [
   {
    "q": "maintain computer systems = ؟",
    "o": [
     "تحافظ عليها شغالة",
     "تمسحها",
     "تبيعها",
     "تبطّأها"
    ],
    "a": 0,
    "w": "maintain = keep them working well.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "monitor = ؟",
    "o": [
     "تراقب وتتابع",
     "تصلّح",
     "تحذف",
     "تنسخ"
    ],
    "a": 0,
    "w": "monitor = watch and check.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "analyze = ؟",
    "o": [
     "تفحص بعناية",
     "تطبع",
     "تشغّل",
     "تخزّن"
    ],
    "a": 0,
    "w": "analyze = examine carefully.",
    "topic": [
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "end user = ؟",
    "o": [
     "المطوّر",
     "المستخدم النهائي",
     "المدير",
     "الفني"
    ],
    "a": 1,
    "w": "end user = اللي بيستخدم البرنامج في شغله.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "operating system = ؟",
    "o": [
     "برنامج تشغيل وإدارة الجهاز",
     "متصفح",
     "ملف نصي",
     "شبكة"
    ],
    "a": 0,
    "w": "زي Windows وLinux.",
    "topic": [
     "برامج IT مقابل برامج غير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "troubleshoot = ؟",
    "o": [
     "تتبع المشكلة وتصلّحها",
     "تحذف الملفات",
     "تزوّد السرعة",
     "تنسخ البيانات"
    ],
    "a": 0,
    "w": "troubleshoot = تلقى سبب المشكلة وتحلها.",
    "topic": [
     "برامج IT مقابل برامج غير IT",
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "backup = ؟",
    "o": [
     "نسخة احتياطية",
     "تحديث",
     "تسريع",
     "تسجيل دخول"
    ],
    "a": 0,
    "w": "backup = نسخة تحفظها لو حصل عطل.",
    "topic": [
     "برامج IT مقابل برامج غير IT",
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "install software = ؟",
    "o": [
     "تنصّب البرنامج",
     "تمسحه",
     "تبيعه",
     "تكسره"
    ],
    "a": 0,
    "w": "install = تنصيب.",
    "topic": [
     "برامج IT وغير IT"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "upgrade = ؟",
    "o": [
     "ترقية لنسخة أحدث",
     "إلغاء تثبيت",
     "نسخ",
     "تصغير"
    ],
    "a": 0,
    "w": "upgrade = نسخة أحدث.",
    "topic": [
     "برامج IT مقابل برامج غير IT",
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   },
   {
    "q": "network = ؟",
    "o": [
     "مجموعة أجهزة متصلة ببعض",
     "برنامج مكتبي",
     "ملف نصي",
     "مستخدم"
    ],
    "a": 0,
    "w": "network = أجهزة متصلة بتتبادل بيانات.",
    "topic": [
     "برامج IT مقابل برامج غير IT",
     "أسئلة المعنى"
    ],
    "src": "bank",
    "ref": "files/english-chinese/mcq-revision.pdf"
   }
  ]
 },
 "ppcs": {
  "05": [
   {
    "q": "حسب المحاضرة، التفكير الإبداعي…",
    "o": [
     "موهبة بتتولد معاك بس",
     "مهارة يمكن تتعلمها",
     "حاجة مالهاش علاقة بالشغل",
     "مقصور على الفنانين"
    ],
    "a": 1,
    "w": "المحاضرة بتقول: Creative thinking is not a talent, it is a skill that can be learnt (Edward de Bono).",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "تعريف الإبداع في المحاضرة:",
    "o": [
     "حفظ المعلومات",
     "تحويل أفكار جديدة وخيالية لواقع",
     "تكرار الحل القديم",
     "تجنب المخاطرة"
    ],
    "a": 1,
    "w": "Creativity = turning new and imaginative ideas into reality.",
    "topic": [
     "إيه هو الإبداع"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "من تعريفات المحاضرة، الإبداع كمان «القدرة على…»",
    "o": [
     "توليد أفكار جديدة بدمج أو تغيير أو إعادة استخدام أفكار موجودة",
     "شراء أدوات جديدة",
     "نسخ شغل زميلك",
     "تجنب الملاحظات"
    ],
    "a": 0,
    "w": "ability to generate new ideas by combining, changing, or reapplying existing ideas.",
    "topic": [
     "إيه هو الإبداع"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "الإبداع كـ«اتجاه» (attitude) معناه…",
    "o": [
     "رفض التغيير",
     "تقبّل التغيير والأفكار الجديدة واللعب بالاحتمالات",
     "الالتزام بالروتين",
     "الاعتماد على الحظ"
    ],
    "a": 1,
    "w": "attitude to accept change and new ideas — flexibility of outlook.",
    "topic": [
     "إيه هو الإبداع"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "التفكير الإبداعي بيفيد الفريق إزاي؟",
    "o": [
     "بيبطّأ الشغل",
     "بيحسّن العمل الجماعي والإنتاجية",
     "بيلغي الأدوار",
     "بيقلل الأفكار"
    ],
    "a": 1,
    "w": "المحاضرة: بيضيف قوة لقدراتك وبيحسّن teamwork والإنتاجية.",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "الإبداع كعملية معناه؟",
    "o": [
     "توليد أفكار جديدة واختيار الأنسب وتنفيذها",
     "تكرار نفس الحل",
     "حفظ الأفكار",
     "رفض أي فكرة جديدة"
    ],
    "a": 0,
    "w": "الإبداع مش فكرة بس، لازم اختيار وتنفيذ.",
    "topic": [
     "إيه هو الإبداع"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "أهم عائق للتفكير الإبداعي في الفريق؟",
    "o": [
     "النقد المبكر للأفكار",
     "الاستماع",
     "طرح أسئلة",
     "التجريب"
    ],
    "a": 0,
    "w": "النقد المبكر بيقتل توليد الأفكار، فبيتأجل للاختيار.",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة",
     "إيه هو الإبداع",
     "حل المشكلات"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "التفكير الإبداعي بيساعد في حل المشاكل إزاي؟",
    "o": [
     "بيفتح بدائل أكتر للحل",
     "بيبطّأ كل حاجة",
     "بيقلل الخيارات",
     "مش بيساعد"
    ],
    "a": 0,
    "w": "البدائل الأكتر بتزوّد فرصة اختيار حل أفضل.",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   },
   {
    "q": "في مرحلة توليد الأفكار، القاعدة؟",
    "o": [
     "كمية الأفكار الأول من غير نقد",
     "نقد كل فكرة فورًا",
     "اختيار أول فكرة",
     "مفيش أفكار"
    ],
    "a": 0,
    "w": "التوليد الأول، والنقد بعدين.",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة",
     "إيه هو الإبداع",
     "حل المشكلات"
    ],
    "src": "bank",
    "ref": "files/ppcs/lec-5.pdf"
   }
  ],
  "01": [
   {
    "q": "أهم عنصر في التواصل الفعّال؟",
    "o": [
     "الاستماع الفعّال وفهم الطرف التاني",
     "الكلام الكتير",
     "الصوت العالي",
     "المصطلحات الصعبة"
    ],
    "a": 0,
    "w": "الاستماع الجيد قبل الرد.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "التفكير الإبداعي (Creative Thinking) معناه…",
    "o": [
     "توليد أفكار جديدة ومختلفة",
     "حفظ المعلومة",
     "تكرار الحل القديم",
     "تجنب المشكلة"
    ],
    "a": 0,
    "w": "توليد بدائل وحلول جديدة.",
    "topic": [
     "التفكير الإبداعي مهارة مش موهبة",
     "حل المشكلات"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "خطوات حل المشكلة؟",
    "o": [
     "تحديد المشكلة، تحليل الأسباب، اقتراح حلول، اختيار وتنفيذ وتقييم",
     "تجاهل المشكلة",
     "الحل بالتخمين",
     "تأجيلها"
    ],
    "a": 0,
    "w": "منهجية منظمة.",
    "topic": [
     "مهارات التوظيف",
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "في العرض التقديمي، الأهم…",
    "o": [
     "وضوح الرسالة والجمهور المستهدف",
     "عدد الشرائح",
     "الألوان بس",
     "القراءة من الورق"
    ],
    "a": 0,
    "w": "الرسالة والجمهور.",
    "topic": [
     "مهارات التوظيف",
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "t": "tf",
    "q": "التفكير الإبداعي معناه تكرار نفس الحل القديم.",
    "o": [
     "صح",
     "خطأ"
    ],
    "a": 1,
    "w": "الإبداع توليد أفكار جديدة.",
    "topic": [
     "إيه هو الإبداع"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "تعريف مهارات التوظيف؟",
    "o": [
     "مهارات بتحسّن قدرتك على إيجاد شغل والاستمرار فيه",
     "الدرجات العلمية بس",
     "الخبرة التقنية بس",
     "الشهادات الدولية"
    ],
    "a": 0,
    "w": "التعريف من المحاضرة: مهارات بتخليك تلاقي شغل وتكمّل.",
    "topic": [
     "مهارات التوظيف"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "الفرق بين Soft وHard skills؟",
    "o": [
     "Soft تعاملية وHard تقنية",
     "الاتنين تقنيين",
     "Soft للامتحانات",
     "Hard للتواصل"
    ],
    "a": 0,
    "w": "Soft زي التواصل والعمل الجماعي، Hard زي البرمجة وقواعد البيانات.",
    "topic": [
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "Soft skills هي المهارات…",
    "o": [
     "التعاملية زي التواصل والعمل الجماعي",
     "التقنية زي البرمجة",
     "الخاصة بالهاردوير",
     "اللغوية بس"
    ],
    "a": 0,
    "w": "Hard مهارات تقنية، وSoft مهارات تعاملية.",
    "topic": [
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "Employability skills معناها؟",
    "o": [
     "مهارات بتخليك مرغوب في سوق العمل",
     "شهادة تخرج",
     "خبرة سنين بس",
     "مهارات الكمبيوتر بس"
    ],
    "a": 0,
    "w": "بتشمل التقنية والشخصية مع بعض.",
    "topic": [
     "مهارات التوظيف"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "في العرض التقديمي، أهم حاجة؟",
    "o": [
     "تحديد الجمهور وتوصيل الرسالة بوضوح",
     "عدد الشرائح",
     "الألوان بس",
     "الطول"
    ],
    "a": 0,
    "w": "الرسالة والجمهور قبل أي تنسيق.",
    "topic": [
     "مهارات التوظيف",
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   },
   {
    "q": "خطوات حل المشكلة بتبدأ بـ…",
    "o": [
     "تحديد المشكلة وتحليل أسبابها",
     "تنفيذ الحل",
     "اختيار الحل",
     "التقييم"
    ],
    "a": 0,
    "w": "من غير تحديد المشكلة، أي حل هيبقى تخمين.",
    "topic": [
     "مهارات التوظيف",
     "مهارات شخصية وتقنية"
    ],
    "src": "bank",
    "ref": "files/ppcs/01-employability-skills.pdf"
   }
  ],
  "02": [
   {
    "q": "ترتيب دورة التواصل؟",
    "o": [
     "مرسل ← ترميز ← قناة ← مستقبل ← فك ترميز ← تغذية راجعة",
     "مستقبل ← قناة ← مرسل",
     "رسالة ← حذف ← رد",
     "قناة ← مرسل ← مستقبل"
    ],
    "a": 0,
    "w": "الدورة بتبدأ بالمرسل وتقفل بالتغذية الراجعة.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "التشويش (Noise) معناه؟",
    "o": [
     "أي حاجة بتشوّه الرسالة",
     "صوت عالي بس",
     "رد المرسل",
     "نوع من القنوات"
    ],
    "a": 0,
    "w": "ممكن يكون اتصال سيئ أو مصطلحات أو انفعال.",
    "topic": [
     "التشويش"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "التواصل الرسمي (Formal) هو؟",
    "o": [
     "تبادل منظم وموثّق داخل المؤسسة",
     "كلام في الاستراحة",
     "إشاعة",
     "رسالة شخصية"
    ],
    "a": 0,
    "w": "تقارير وسياسات ومراسلات موثقة.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "الترميز (Encoding) في دورة التواصل معناه؟",
    "o": [
     "تحويل الفكرة لرسالة بكلمات أو رموز",
     "فك فهم الرسالة",
     "إرسال الرسالة",
     "تجاهل الرسالة"
    ],
    "a": 0,
    "w": "المُرسل بيكود الفكرة، والمستقبل بيفك الترميز.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "فك الترميز (Decoding) بيحصل عند مين؟",
    "o": [
     "المستقبل",
     "المرسل",
     "القناة",
     "التغذية الراجعة"
    ],
    "a": 0,
    "w": "المستقبل هو اللي بيفهم الرسالة ويفكها.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "التغذية الراجعة (Feedback) فايدتها؟",
    "o": [
     "بتأكد إن الرسالة وصلت وفهمت صح",
     "بتطوّل الكلام",
     "بتلغي الرسالة",
     "مش مهمة"
    ],
    "a": 0,
    "w": "من غيرها مفيش تأكيد إن التواصل نجح.",
    "topic": [
     "دورة التواصل",
     "التشويش"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "اختيار القناة بيتوقف على إيه؟",
    "o": [
     "نوع الرسالة والجمهور والسرعة المطلوبة",
     "لون الشاشة",
     "طول الكلام بس",
     "عدد الحاضرين بس"
    ],
    "a": 0,
    "w": "رسالة رسمية محتاجة قناة موثّقة، والعاجلة محتاجة قناة سريعة.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "التشويش (Noise) أمثلته؟",
    "o": [
     "صوت عالي أو لغة غير مفهومة أو انقطاع الشبكة",
     "التغذية الراجعة",
     "الترميز",
     "القناة نفسها"
    ],
    "a": 0,
    "w": "أي حاجة بتشوّه الرسالة بين المرسل والمستقبل.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   },
   {
    "q": "التواصل غير الرسمي (Informal)؟",
    "o": [
     "كلام عادي بين الزملاء من غير إجراءات موثّقة",
     "تقارير رسمية",
     "خطابات إدارية",
     "إعلانات الشركة"
    ],
    "a": 0,
    "w": "غير الرسمي سريع بس مش موثّق.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/02-communication-cycle.pdf"
   }
  ],
  "03": [
   {
    "q": "التواصل من المدير للموظفين اسمه؟",
    "o": [
     "Downward",
     "Upward",
     "Horizontal",
     "Diagonal"
    ],
    "a": 0,
    "w": "من فوق لتحت.",
    "topic": [
     "من فوق لتحت"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "التواصل القطري (Diagonal) بين مين؟",
    "o": [
     "مستويات وإدارات مختلفة",
     "زملاء نفس المستوى",
     "المدير والموظف",
     "العملاء"
    ],
    "a": 0,
    "w": "بيقطع المستويات والإدارات.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "إيه اللي بيحدد الاتجاه الغالب للتواصل في مؤسسة؟",
    "o": [
     "حجم المؤسسة وطبيعتها وهيكلها",
     "عدد الإيميلات",
     "اسم المدير",
     "نوع الأجهزة"
    ],
    "a": 0,
    "w": "الهيكل والحجم بيحددوا التدفق.",
    "topic": [
     "من فوق لتحت",
     "من تحت لفوق"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "التواصل من الموظف للمدير اسمه؟",
    "o": [
     "Upward",
     "Downward",
     "Horizontal",
     "Diagonal"
    ],
    "a": 0,
    "w": "لفوق = Upward، ولتحت = Downward.",
    "topic": [
     "من تحت لفوق"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "التواصل الأفقي (Horizontal) بين مين؟",
    "o": [
     "زملاء في نفس المستوى",
     "المدير والموظف",
     "إدارات مختلفة المستويات",
     "الشركة والعميل"
    ],
    "a": 0,
    "w": "أفقي = نفس المستوى الوظيفي.",
    "topic": [
     "من فوق لتحت",
     "من تحت لفوق"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "أكبر عيب في التواصل القطري (Diagonal)؟",
    "o": [
     "ممكن يتخطى التسلسل الإداري ويسبب لبس",
     "إنه بطيء دايمًا",
     "إنه ممنوع تمامًا",
     "إنه مكلف"
    ],
    "a": 0,
    "w": "بيقطع المستويات، فلازم يكون منظم عشان مايحصلش تشويش.",
    "topic": [
     "دورة التواصل"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "الهيكل التنظيمي بيأثر على التواصل إزاي؟",
    "o": [
     "بيحدد الاتجاهات الرسمية والمسؤوليات",
     "مبيأثرش خالص",
     "بيغيّر اللغة",
     "بيحدد الأجور"
    ],
    "a": 0,
    "w": "حجم المؤسسة وهيكلها بيحددوا الاتجاه الغالب للتواصل.",
    "topic": [
     "من فوق لتحت",
     "من تحت لفوق"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "في مؤسسة صغيرة، التواصل الغالب؟",
    "o": [
     "غير رسمي وأفقي أكتر",
     "رسمي جدًا وطويل",
     "قطري بس",
     "مفيش تواصل"
    ],
    "a": 0,
    "w": "المؤسسات الصغيرة بتميل لتواصل مباشر وسريع.",
    "topic": [
     "من فوق لتحت",
     "من تحت لفوق"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   },
   {
    "q": "الاجتماع الدوري بين المدير والفريق بيعتبر؟",
    "o": [
     "تواصل رسمي لتحت (Downward)",
     "تواصل غير رسمي",
     "تواصل قطري",
     "تواصل خارجي"
    ],
    "a": 0,
    "w": "اجتماع رسمي من المدير للفريق.",
    "topic": [
     "من فوق لتحت"
    ],
    "src": "bank",
    "ref": "files/ppcs/03-communication-flow.pdf"
   }
  ],
  "04": [
   {
    "q": "إيه أهم شرط في الفريق؟",
    "o": [
     "هدف مشترك وأدوار واضحة",
     "عدد كبير من الأعضاء",
     "قائد بيتكلم بس",
     "اجتماعات كتير"
    ],
    "a": 0,
    "w": "من غير أدوار واضحة الشغل بيتكرر.",
    "topic": [
     "العمل الجماعي"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "الخلاف البنّاء معناه؟",
    "o": [
     "اختلاف على الفكرة مع احترام الشخص",
     "تجنب الكلام",
     "فرض الرأي",
     "الانسحاب"
    ],
    "a": 0,
    "w": "بالحجة والدليل مش بالصوت.",
    "topic": [
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "التغذية الراجعة المفيدة؟",
    "o": [
     "محددة ومبنية على سلوك قابل للتغيير",
     "عامة ومبهمة",
     "في العلن دايمًا",
     "متأخرة"
    ],
    "a": 0,
    "w": "الوضوح والقابلية للتطبيق.",
    "topic": [
     "العمل الجماعي",
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "مراحل تكوين الفريق بتبدأ بـ…",
    "o": [
     "Forming ثم Storming",
     "Performing ثم Forming",
     "Norming ثم Forming",
     "Storming ثم Forming"
    ],
    "a": 0,
    "w": "التسلسل: Forming ← Storming ← Norming ← Performing.",
    "topic": [
     "العمل الجماعي",
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "مرحلة Storming معناها؟",
    "o": [
     "صراع واختلاف على الأدوار والطريقة",
     "هدوء تام",
     "إنجاز كامل",
     "انتهاء الفريق"
    ],
    "a": 0,
    "w": "طبيعي يحصل اختلاف في البداية ويتحل بالقواعد.",
    "topic": [
     "العمل الجماعي",
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "الأدوار الواضحة في الفريق بتفيد إيه؟",
    "o": [
     "بتمنع تكرار الشغل وتضييع المسؤوليات",
     "بتقلل التعاون",
     "بتطوّل الوقت",
     "مش مهمة"
    ],
    "a": 0,
    "w": "كل واحد عارف شغله، فالتعاون بيبقى أسهل.",
    "topic": [
     "العمل الجماعي"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "الخلاف البنّاء بيفرق عن الهدّام إزاي؟",
    "o": [
     "بيركّز على الفكرة وبحترم الشخص",
     "بيهاجم الشخص",
     "بيتجنّب الحل",
     "بيخرّب الفريق"
    ],
    "a": 0,
    "w": "الخلاف البنّاء بيحسّن القرار.",
    "topic": [
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "التغذية الراجعة الكويسة لازم تكون…",
    "o": [
     "محددة وعلى سلوك قابل للتغيير",
     "عامة زي «شغلك وحش»",
     "أمام الكل دايمًا",
     "بعد شهر"
    ],
    "a": 0,
    "w": "التحديد بيخليها قابلة للتنفيذ.",
    "topic": [
     "العمل الجماعي",
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   },
   {
    "q": "القائد في الفريق بيعمل إيه؟",
    "o": [
     "بيوضّح الهدف ويوزّع الأدوار ويتابع",
     "بيعمل كل حاجة لوحده",
     "بيدير بس العقاب",
     "مش بيتدخل خالص"
    ],
    "a": 0,
    "w": "التنسيق والوضوح أهم من الشغل الفردي.",
    "topic": [
     "العمل الجماعي",
     "الخلاف البنّاء"
    ],
    "src": "bank",
    "ref": "files/ppcs/04-teamwork.pdf"
   }
  ]
 }
};

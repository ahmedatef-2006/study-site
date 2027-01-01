/* ===== تدريب القراءة — ٦ قطع أصلية (practice) ===== */
window.EN = window.EN || {};

EN.reading = [
  {
    id: "r1", title: "Artificial Intelligence in Everyday Life", title_ar: "الذكاء الاصطناعي في الحياة اليومية", skill: "Reading", source: "practice",
    paras: [
      "Artificial intelligence (AI) is the ability of a computer system to perform tasks that normally require human intelligence, such as learning, [[reasoning]], and decision-making. Modern AI systems are trained on large amounts of data, and they improve their performance as they process more examples.",
      "AI is already part of daily life. Search engines rank results, phones recognise faces, and banks detect [[fraud]] within seconds. In medicine, AI helps doctors read scans; in agriculture, it helps farmers [[detect]] plant diseases early.",
      "However, AI is not always neutral. If the training data is [[biased]], the system may produce unfair decisions. For this reason, researchers argue that AI must be developed and used [[responsibly]], with clear rules about who is accountable when a system makes a mistake."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "reasoning", q: "In the first paragraph, the word «reasoning» is closest in meaning to…",
        o: ["thinking logically", "moving quickly", "counting numbers", "storing files"], a: 0,
        w: "reasoning = التفكير المنطقي. السياق بيقول «tasks that require human intelligence» زي learning وdecision-making." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "Pronoun Reference", hl: "their", q: "The word «their» in «they improve their performance» refers to…",
        o: ["modern AI systems", "large amounts of data", "search engines", "human beings"], a: 0,
        w: "الضمير بيرجع للاسم الجمع اللي قبله: modern AI systems. مفيش داعي لمعلوماتك العامة — الرابط اللغوي كفاية." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "Main Idea", q: "What is the main idea of the passage?",
        o: ["AI is useful in daily life but needs responsible use", "AI will replace doctors and farmers", "Search engines are the best example of AI", "AI cannot make mistakes"], a: 0,
        w: "القطعة بتشرح فوايد AI في مجالات مختلفة، وبعدها بتقول إنه محتاج استخدام مسؤول — دي الفكرة العامة." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "Explicit Information", q: "According to the passage, AI helps farmers to…",
        o: ["detect plant diseases early", "sell their crops online", "predict the weather", "design new machines"], a: 0,
        w: "مذكور حرفيًا في الفقرة التانية: «it helps farmers detect plant diseases early»." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "Inference", q: "What can we infer from the third paragraph?",
        o: ["Unbiased data is necessary for fair AI decisions", "AI never makes unfair decisions", "Banks should stop using AI", "Training data is not important"], a: 0,
        w: "لو البيانات biased فالنتيجة unfair، يبقى الاستنتاج إن البيانات النزيهة ضرورية للعدالة." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "Academic vs Nonacademic", q: "Which sentence from the passage is the most academic?",
        o: ["AI must be developed and used responsibly, with clear rules.", "AI is a game changer for everyone.", "AI is a double-edged sword.", "AI is the next big thing."], a: 0,
        w: "الوصف المباشر بقواعد واضحة أكاديمي؛ «game changer» و«double-edged sword» و«next big thing» تعبيرات مجازية." , topic:["الذكاء الاصطناعي في الحياة اليومية"]},
      { type: "True / False", q: "True or false: «According to the passage, AI systems never improve after training.»",
        o: ["True", "False", "Not given", "Cannot be decided"], a: 1,
        w: "خطأ — القطعة بتقول إن الأداء بيتحسن مع معالجة أمثلة أكتر." , topic:["الذكاء الاصطناعي في الحياة اليومية"]}
    ]
  },
  {
    id: "r2", title: "Data Quality: Why It Matters", title_ar: "جودة البيانات", skill: "Reading", source: "practice",
    paras: [
      "Data quality describes how accurate, complete, and consistent a dataset is. A dataset may be large, but if it contains [[duplicate]] records, missing values, or inconsistent formats, the analysis built on it will be unreliable.",
      "In practice, poor data quality is expensive. Teams spend hours correcting records that were entered twice, and models trained on noisy data produce [[inaccurate]] predictions. In a hospital, a missing field can delay a patient's treatment; in a bank, a wrong address can block a transfer.",
      "Improving quality begins with [[validation]] at the point of entry: required fields, correct formats, and range checks. After collection, the data should be cleaned, documented, and reviewed regularly. Organisations that treat data quality as a continuous process, rather than a one-time task, make better decisions."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "duplicate", q: "The word «duplicate» in the first paragraph means…",
        o: ["copied and repeated", "deleted by mistake", "sorted alphabetically", "stored in the cloud"], a: 0,
        w: "duplicate = مكرر. السياق بيذكر مشاكل الجودة: تكرار، قيم ناقصة، صيغ مختلفة." , topic:["جودة البيانات"]},
      { type: "Pronoun Reference", hl: "it", q: "In «the analysis built on it will be unreliable», the word «it» refers to…",
        o: ["the dataset", "the analysis", "the record", "the format"], a: 0,
        w: "it بيرجع للاسم المفرد اللي قبله: a dataset. التحليل مبني على البيانات." , topic:["جودة البيانات"]},
      { type: "Main Idea", q: "The passage is mainly about…",
        o: ["why data quality matters and how to improve it", "how to design a database", "the cost of computers in hospitals", "how to write a validation report"], a: 0,
        w: "القطعة بتشرح تعريف الجودة، تكلفتها، وطريقة تحسينها — يعني السبب والعلاج." , topic:["جودة البيانات"]},
      { type: "Explicit Information", q: "Where should validation start, according to the passage?",
        o: ["At the point of data entry", "After the analysis is finished", "Inside the machine-learning model", "In the final report"], a: 0,
        w: "مذكور: «validation at the point of entry»." , topic:["جودة البيانات"]},
      { type: "Inference", q: "What does the hospital example suggest?",
        o: ["Missing data can have serious practical consequences", "Hospitals collect too much data", "Doctors do not use data", "Data quality is only a technical issue"], a: 0,
        w: "الحقل الناقص بيأخر علاج مريض — يعني النتيجة عملية وخطيرة مش تقنية بس." , topic:["جودة البيانات"]},
      { type: "Academic vs Nonacademic", q: "Which of these is the most academic way to state the idea?",
        o: ["Incomplete records reduce the reliability of clinical decisions.", "Bad data is a total mess.", "Garbage data is a nightmare.", "You can't trust messy files."], a: 0,
        w: "الصياغة المباشرة الدقيقة (reduce the reliability) أكاديمية؛ الباقي عامي وتعبيري." , topic:["جودة البيانات"]},
      { type: "True / False", q: "True or false: «A large dataset is always a reliable dataset.»",
        o: ["True", "False", "Not given", "Only for banks"], a: 1,
        w: "خطأ — القطعة بتقول بالحرف: «A dataset may be large, but if it contains duplicate records…» يبقى الحجم مش ضمان." , topic:["جودة البيانات"]}
    ]
  },
  {
    id: "r3", title: "From Raw Data to Useful Information", title_ar: "من البيانات الخام للمعلومة", skill: "Reading", source: "practice",
    paras: [
      "Raw data is rarely ready for analysis. The first stage is [[collection]]: sensors, surveys, or transaction logs record events. The second stage is processing, in which the data is organised, errors are removed, and values are converted into a consistent format.",
      "Only after processing can the data be analysed. Analysts look for patterns, compare groups, and test hypotheses. In machine learning, the processed data is split into a training set and a test set so that the model can be [[evaluated]] on examples it has not seen before.",
      "It is important to note that processing is not a single step. If new errors appear later, the pipeline returns to cleaning. A well-designed pipeline records every change, because [[reproducibility]] is essential when results are published or audited."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "evaluated", q: "The word «evaluated» in the second paragraph means…",
        o: ["assessed or judged", "deleted completely", "collected again", "compressed"], a: 0,
        w: "evaluated = اتقيّم/اتحكم عليه. الموديل بيتحكم عليه على أمثلة ما شافهاش." , topic:["من البيانات الخام للمعلومة"]},
      { type: "Pronoun Reference", hl: "it", q: "In «examples it has not seen before», «it» refers to…",
        o: ["the model", "the training set", "the test set", "the analyst"], a: 0,
        w: "it بيرجع للموديل: الأمثلة اللي الموديل مشافاهاش." , topic:["من البيانات الخام للمعلومة"]},
      { type: "Main Idea", q: "Which statement best summarises the passage?",
        o: ["Data must be collected, processed and analysed in a documented pipeline", "Machine learning replaces data processing", "Only sensors produce useful data", "Processing happens once and never repeats"], a: 0,
        w: "القطعة بتمشي على المراحل بالترتيب وتأكد على التوثيق والتكرار." , topic:["من البيانات الخام للمعلومة"]},
      { type: "Explicit Information", q: "Why is processed data split into training and test sets?",
        o: ["To evaluate the model on unseen examples", "To make the file smaller", "To remove duplicates", "To speed up collection"], a: 0,
        w: "مذكور: «so that the model can be evaluated on examples it has not seen before»." , topic:["من البيانات الخام للمعلومة"]},
      { type: "Inference", q: "What can be inferred about a pipeline that records every change?",
        o: ["Its results can be checked and repeated by others", "It runs faster than other pipelines", "It removes the need for cleaning", "It guarantees perfect accuracy"], a: 0,
        w: "لأن reproducibility ضرورية عند النشر أو المراجعة، فالتسجيل بيخلي النتايج قابلة للتحقق والتكرار." , topic:["من البيانات الخام للمعلومة"]},
      { type: "Academic vs Nonacademic", q: "Which sentence is nonacademic?",
        o: ["The pipeline is a total game changer.", "The pipeline records every modification.", "Processing removes inconsistent values.", "Reproducibility supports published results."], a: 0,
        w: "«game changer» تعبير مجازي/دعائي، مش لغة أكاديمية." , topic:["من البيانات الخام للمعلومة"]},
      { type: "True / False", q: "True or false: «Processing is a one-time step that is never repeated.»",
        o: ["True", "False", "Only in machine learning", "Not stated"], a: 1,
        w: "خطأ — القطعة: «processing is not a single step» والـ pipeline بيرجع للتنظيف لو ظهرت أخطاء." , topic:["من البيانات الخام للمعلومة"]}
    ]
  },
  {
    id: "r4", title: "Operating Systems: The Manager Inside", title_ar: "أنظمة التشغيل", skill: "Reading", source: "practice",
    paras: [
      "An operating system (OS) is software that manages hardware and provides services to applications. It allocates memory, schedules processes, controls input and output devices, and enforces [[permissions]] between users.",
      "Windows, Linux and macOS are general-purpose operating systems. Each one hides the complexity of the hardware from the user: an application does not need to know which disk or network card is installed, because the OS presents a [[consistent]] interface.",
      "Modern operating systems also provide security features such as user accounts, encryption and updates. When a system is not updated, [[vulnerabilities]] remain open, and attackers may exploit them. For this reason, administrators schedule updates and monitor logs regularly."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "consistent", q: "The word «consistent» in the second paragraph means…",
        o: ["the same and predictable", "expensive and complex", "fast and modern", "hidden and private"], a: 0,
        w: "consistent = ثابت ومتوقع. الواجهة واحدة مهما اختلف الهاردوير." , topic:["أنظمة التشغيل"]},
      { type: "Pronoun Reference", hl: "them", q: "In «attackers may exploit them», «them» refers to…",
        o: ["vulnerabilities", "updates", "administrators", "user accounts"], a: 0,
        w: "them بيرجع لأقرب جمع مناسب: vulnerabilities (الثغرات)." , topic:["أنظمة التشغيل"]},
      { type: "Main Idea", q: "The passage explains that an operating system…",
        o: ["manages hardware and protects the system", "replaces application software", "is only needed on servers", "removes the need for updates"], a: 0,
        w: "القطعة عن إدارة الهاردوير والخدمات والأمان." , topic:["أنظمة التشغيل"]},
      { type: "Explicit Information", q: "Which of these is given as a general-purpose operating system?",
        o: ["Linux", "Excel", "Photoshop", "Google Workspace"], a: 0,
        w: "مذكور: Windows وLinux وmacOS. الباقي برامج تطبيقية." , topic:["أنظمة التشغيل"]},
      { type: "Inference", q: "What does the third paragraph suggest about unpatched systems?",
        o: ["They are exposed to known attacks", "They run faster", "They need more memory", "They cannot connect to a network"], a: 0,
        w: "لو التحديثات ما اتعملتش، الثغرات بتفضل مفتوحة والمهاجمين بيستغلوها." , topic:["أنظمة التشغيل"]},
      { type: "Academic vs Nonacademic", q: "Which sentence is academic?",
        o: ["Regular updates reduce known vulnerabilities.", "Updates are a lifesaver.", "No updates means total disaster.", "Updates keep everything super safe."], a: 0,
        w: "الصياغة الدقيقة (reduce known vulnerabilities) أكاديمية؛ الباقي مبالغ وتعبيري." , topic:["أنظمة التشغيل"]},
      { type: "True / False", q: "True or false: «According to the passage, applications must know which disk is installed.»",
        o: ["True", "False", "Only on Linux", "Not stated"], a: 1,
        w: "خطأ — القطعة بتقول العكس: التطبيق مش محتاج يعرف، لأن الـOS بيوفر واجهة ثابتة." , topic:["أنظمة التشغيل"]}
    ]
  },
  {
    id: "r5", title: "IT and Non-IT Software", title_ar: "برامج IT وغير IT", skill: "Reading", source: "practice",
    paras: [
      "Software is often divided into IT software and non-IT software. IT software supports the operation, maintenance and security of computer systems: operating systems, network monitors, backup tools and administrative consoles. Non-IT software serves the everyday tasks of an end user, such as writing a document, preparing a spreadsheet, or editing a photograph.",
      "The difference is not about size or price. A large spreadsheet file is still non-IT software, while a small network tool is IT software. The distinguishing factor is the [[purpose]] and the type of user, not the cost of the licence.",
      "Some products combine both functions. Cloud productivity suites, for example, offer document editing for ordinary users and administrative controls for system administrators. In such cases, the same product may be classified differently depending on the [[context]] in which it is used."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "purpose", q: "The word «purpose» in the second paragraph is closest in meaning to…",
        o: ["the reason it is used", "the price it costs", "the company that made it", "the number of users"], a: 0,
        w: "purpose = الغرض/الهدف من الاستخدام، وهو الفيصل في التصنيف." , topic:["برامج IT وغير IT"]},
      { type: "Pronoun Reference", hl: "it", q: "In «depending on the context in which it is used», «it» refers to…",
        o: ["the same product", "the context", "the document", "the administrator"], a: 0,
        w: "it بيرجع للـ product: نفس المنتج بيتصنف بشكل مختلف حسب سياق استخدامه." , topic:["برامج IT وغير IT"]},
      { type: "Main Idea", q: "The passage is mainly about…",
        o: ["how IT and non-IT software are classified", "why software is expensive", "how to install an operating system", "the history of cloud computing"], a: 0,
        w: "القطعة بتشرح الفرق ومعيار التصنيف والحالات المشتركة." , topic:["برامج IT وغير IT"]},
      { type: "Explicit Information", q: "According to the passage, a large spreadsheet file is…",
        o: ["non-IT software", "IT software", "an operating system", "a network monitor"], a: 0,
        w: "مذكور حرفيًا: «A large spreadsheet file is still non-IT software»." , topic:["برامج IT وغير IT"]},
      { type: "Inference", q: "Why can the same cloud suite be classified differently?",
        o: ["Because classification depends on how it is used", "Because the price changes monthly", "Because it has no licence", "Because it works only online"], a: 0,
        w: "القطعة بتقول التصنيف بيرجع لسياق الاستخدام (context)." , topic:["برامج IT وغير IT"]},
      { type: "Academic vs Nonacademic", q: "Which sentence is the most academic?",
        o: ["Classification depends on purpose rather than cost.", "Cost has nothing to do with it, seriously.", "Price is a total red herring.", "It's all about the money, isn't it?"], a: 0,
        w: "البناء المقارن الرسمي (rather than) أكاديمي؛ الباقي حواري." , topic:["برامج IT وغير IT"]},
      { type: "True / False", q: "True or false: «According to the passage, IT software is classified by its price.»",
        o: ["True", "False", "Only for small tools", "Not stated"], a: 1,
        w: "خطأ — القطعة بتنفي السعر كمعيار: «not about size or price»." , topic:["برامج IT وغير IT"]}
    ]
  },
  {
    id: "r6", title: "Responsible Use of AI", title_ar: "الاستخدام المسؤول للذكاء الاصطناعي", skill: "Reading", source: "practice",
    paras: [
      "Responsible AI is a set of principles for building and using artificial intelligence in ways that are fair, transparent and safe. It covers the whole lifecycle: how data is collected, how models are trained, how decisions are explained, and how mistakes are corrected.",
      "Transparency means that users can understand, at least in general terms, how a decision was reached. [[Accountability]] means that a person or an organisation is answerable when a system causes harm. Fairness means that the system does not treat groups differently without a legitimate reason.",
      "These principles are easy to state and hard to [[implement]]. Teams need documentation, testing, and independent review. Where the risks are high, such as health or criminal justice, human oversight remains necessary, because a model cannot be held responsible for its own decisions."
    ],
    qs: [
      { type: "Vocabulary in Context", hl: "Accountability", q: "The word «Accountability» in the second paragraph means…",
        o: ["being answerable for results", "counting users accurately", "keeping data secret", "increasing model speed"], a: 0,
        w: "Accountability = المساءلة: فيه شخص أو جهة مسؤولة تتحاسب لما يحصل ضرر." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "Pronoun Reference", hl: "its", q: "In «a model cannot be held responsible for its own decisions», «its» refers to…",
        o: ["a model", "human oversight", "the team", "health"], a: 0,
        w: "its بيرجع للموديل: الموديل نفسه مش بيتحاسب." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "Main Idea", q: "What is the passage mainly about?",
        o: ["Principles of responsible AI and why they are hard to apply", "How to train a model faster", "Why AI should be banned", "The history of artificial intelligence"], a: 0,
        w: "القطعة بتعرض المبادئ وتوضح إن تطبيقها صعب ومحتاج إشراف بشري." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "Explicit Information", q: "When is human oversight described as necessary?",
        o: ["Where the risks are high", "Only in small companies", "When the model is new", "When data is structured"], a: 0,
        w: "مذكور: «Where the risks are high, such as health or criminal justice, human oversight remains necessary»." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "Inference", q: "Why can't a model be held responsible?",
        o: ["Because responsibility requires a person or organisation", "Because models are too fast", "Because models never make mistakes", "Because data is always biased"], a: 0,
        w: "المساءلة محتاجة جهة تتحاسب، والموديل مش جهة — عشان كده الإشراف البشري ضروري." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "Academic vs Nonacademic", q: "Which sentence is nonacademic?",
        o: ["Responsible AI is a total minefield.", "Responsible AI requires documentation and review.", "Transparency supports user understanding.", "Oversight is necessary in high-risk domains."], a: 0,
        w: "«minefield» صورة مجازية عامية، مش أسلوب أكاديمي." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]},
      { type: "True / False", q: "True or false: «According to the passage, responsible AI applies only to how models are trained.»",
        o: ["True", "False", "Only in healthcare", "Not stated"], a: 1,
        w: "خطأ — القطعة بتقول إنه بيغطي دورة الحياة كلها: الجمع، التدريب، التفسير، التصحيح." , topic:["الاستخدام المسؤول للذكاء الاصطناعي"]}
    ]
  }
];

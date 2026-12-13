export interface GrammarRuleItem {
  nameAr: string;
  formula: string;
  exampleEn: string;
  exampleAr: string;
}

export interface GrammarTopicPageData {
  slug: string;
  titleAr: string;
  titleEn: string;
  metaDescAr: string;
  metaDescEn: string;
  keywordsAr: string[];
  keywordsEn: string[];
  badgeAr: string;
  summaryAr: string;
  summaryEn: string;
  rules: GrammarRuleItem[];
  examTipsAr: string[];
  faqs: { q: string; a: string }[];
}

export const ENGLISH_GRAMMAR_TOPICS: GrammarTopicPageData[] = [
  {
    slug: 'btec-english-grade-11-12',
    titleAr: 'شرح إنجليزي BTEC صف 11 و12 في الأردن (Jordan High Note)',
    titleEn: 'BTEC English Grades 11 & 12 Jordan (Jordan High Note)',
    metaDescAr:
      'شرح شامل لمادة اللغة الإنجليزية مسار BTEC صف 11 و12 في الأردن (منهاج Jordan High Note) مع ترجمة الكلمات بالماوس ونماذج امتحانات وزارية.',
    metaDescEn:
      'Complete Jordan BTEC English guide for Grades 11 and 12 (Jordan High Note) with hover-to-translate and exam practice.',
    keywordsAr: [
      'شرح انجليزي BTEC',
      'امتحانات BTEC الأردن',
      'Jordan High Note',
      'انجليزي بيتيك صف 11',
      'انجليزي بيتيك صف 12',
      'توجيهي مهني BTEC',
      'افضل استاذ انجليزي BTEC',
    ],
    keywordsEn: ['BTEC English Jordan', 'Jordan High Note 11', 'Jordan High Note 12', 'BTEC exam practice'],
    badgeAr: 'مسار BTEC • صف 11 و12',
    summaryAr:
      'تُعد اللغة الإنجليزية من المواد المشتركة الأساسية التي تشكّل 30% من معدل طالب BTEC في الأردن. على منصة توجيهي هب نغطي وحدات Jordan High Note للصفين الحادي عشر والثاني عشر مع ترجمة فورية بالماوس وأسئلة وزارية ومقترحة.',
    summaryEn:
      'English is a core shared subject accounting for 30% of the Jordan BTEC GPA. Master Jordan High Note for Grades 11 and 12 with hover translation and practice exams.',
    rules: [
      {
        nameAr: 'الوحدة الأولى والثانية: الأزمنة وجمل التوكيد (Tenses & Cleft Sentences)',
        formula: 'Present / Past / Future + It is ... who/that ...',
        exampleEn: 'It was Jordan’s vocational schools that introduced BTEC.',
        exampleAr: 'المدارس المهنية في الأردن هي التي قدّمت نظام BTEC.',
      },
      {
        nameAr: 'المبني للمجهول والكلام المنقول (Passive & Reported Speech)',
        formula: 'Object + be + V3 / Reporting verb + backshifted clause',
        exampleEn: 'The technical project is evaluated by certified assessors.',
        exampleAr: 'يتم تقييم المشروع التقني من قبل مقيّمين معتمدين.',
      },
      {
        nameAr: 'الجمل الشرطية والمودال (Conditionals & Modals)',
        formula: 'If + S + V, S + will/would + V1',
        exampleEn: 'If you master core vocabulary, you will boost your 30% score.',
        exampleAr: 'إذا أتقنت المفردات الأساسية، سترفع علامتك في نسبة الـ 30%.',
      },
    ],
    examTipsAr: [
      'ركّز على معاني المفردات داخل القطع باستخدام ميزة تمرير الماوس للترجمة الفورية في المنصة.',
      'تدرّب على أسئلة الاختيار من متعدد (MCQ) الخاصة بالقواعد وإعادة الكتابة.',
      'احفظ أفعال الربط (Linking Words) لأنها تتكرر في أسئلة الفهم والتعبير.',
    ],
    faqs: [
      {
        q: 'كم نسبة مادة اللغة الإنجليزية في معدل BTEC الأردن؟',
        a: 'تشكل المواد المشتركة (ومنها اللغة الإنجليزية) 30% من المعدل النهائي، بينما تشكل وحدات التخصص العملية 70%.',
      },
      {
        q: 'هل يغطي الكورس الصف 11 و12 معاً؟',
        a: 'نعم، تتوفر دروس وامتحانات مخصصة لصف 11 BTEC وصف 12 BTEC وفق منهاج Jordan High Note.',
      },
    ],
  },
  {
    slug: 'tenses',
    titleAr: 'شرح جميع أزمنة اللغة الإنجليزية للتوجيهي (All Tenses)',
    titleEn: 'Complete English Tenses Guide for Tawjihi',
    metaDescAr:
      'شرح أزمنة اللغة الإنجليزية كاملة للتوجيهي الأكاديمي والمتقدم وBTEC: المضارع والماضي والمستقبل التام والمستمر مع الدلائل الزمنية وأسئلة وزارية.',
    metaDescEn:
      'Complete guide to all English tenses for Jordan Tawjihi Academic, Advanced, and BTEC exams.',
    keywordsAr: [
      'أزمنة اللغة الانجليزية',
      'شرح أزمنة التوجيهي',
      'انجليزي متقدم',
      'توجيهي اكاديمي',
      'شرح انجليزي',
      'افضل استاذ انجليزي',
    ],
    keywordsEn: ['English tenses Tawjihi', 'Present Perfect Continuous', 'Future Perfect'],
    badgeAr: 'قواعد التوجيهي • الأزمنة',
    summaryAr:
      'إتقان الأزمنة هو حجر الأساس في امتحان الإنجليزي المتقدم والتوجيهي الأكاديمي وBTEC. كل زمن في الامتحان الوزاري يرتبط بدلائل زمنية واضحة تساعدك على اختيار الصيغة الصحيحة خلال ثوانٍ.',
    summaryEn:
      'Mastering verb tenses is essential for Jordan Tawjihi Academic, Advanced English, and BTEC exams.',
    rules: [
      {
        nameAr: 'المضارع البسيط والمستمر (Present Simple & Continuous)',
        formula: 'V1(s/es) | is/am/are + V-ing',
        exampleEn: 'Water boils at 100°C. / Students are revising right now.',
        exampleAr: 'يغلي الماء عند 100 درجة. / يراجع الطلاب الآن.',
      },
      {
        nameAr: 'المضارع التام والمضارع التام المستمر (Present Perfect & Continuous)',
        formula: 'has/have + V3 | has/have + been + V-ing',
        exampleEn: 'She has been studying English since morning.',
        exampleAr: 'هي تدرس الإنجليزية منذ الصباح.',
      },
      {
        nameAr: 'الماضي التام (Past Perfect)',
        formula: 'had + V3 (مع after / before / by the time)',
        exampleEn: 'After they had finished the exam, they checked their answers.',
        exampleAr: 'بعد أن أنهوا الامتحان، راجعوا إجاباتهم.',
      },
      {
        nameAr: 'المستقبل التام والمستقبل المستمر (Future Perfect & Continuous)',
        formula: 'will have + V3 | will be + V-ing (مع by + future time)',
        exampleEn: 'By next June, we will have completed the curriculum.',
        exampleAr: 'بحلول حزيران القادم، سنكون قد أنهينا المنهاج.',
      },
    ],
    examTipsAr: [
      'ابحث دائماً عن الدليل الزمني في الجملة مثل (since, for, by 2027, before, while).',
      'تذكّر أن أفعال الشعور والإدراك (Stative Verbs) مثل know وbelieve لا تأتي بالاستمرار.',
      'عند وجود حدثين في الماضي، الحدث الأقدم يأخذ الماضي التام (had + V3).',
    ],
    faqs: [
      {
        q: 'ما الفرق بين المضارع التام والمضارع التام المستمر في الوزارة؟',
        a: 'إذا ذُكر عدد أو نتيجة منتهية نستخدم المضارع التام (has/have + V3)، وإذا ركّزت الجملة على استمرارية الفعل وطول المدة مع all day/since/for نستخدم التام المستمر.',
      },
    ],
  },
  {
    slug: 'passive-voice',
    titleAr: 'شرح قاعدة المبني للمجهول (Passive & Impersonal Passive)',
    titleEn: 'Passive Voice & Impersonal Passive for Tawjihi',
    metaDescAr:
      'شرح قاعدة المبني للمجهول والمبني للمجهول غير الشخصي (Impersonal Passive) لطلاب توجيهي متقدم وأكاديمي وBTEC مع خطوات التحويل وأمثلة وزارية.',
    metaDescEn: 'Step-by-step Passive Voice and Impersonal Passive rules for Tawjihi exams.',
    keywordsAr: [
      'المبني للمجهول',
      'Passive Voice',
      'Impersonal Passive',
      'انجليزي متقدم',
      'شرح انجليزي متقدم',
      'توجيهي اكاديمي',
    ],
    keywordsEn: ['Passive Voice Tawjihi', 'Impersonal Passive', 'English grammar'],
    badgeAr: 'قواعد التوجيهي • إعادة الكتابة',
    summaryAr:
      'تتكرر قاعدة المبني للمجهول والمبني للمجهول غير الشخصي في أسئلة التحويل والاختيار من متعدد في التوجيهي الأكاديمي والمتقدم.',
    summaryEn: 'Learn both standard Passive Voice and Impersonal Passive structures tested in Tawjihi.',
    rules: [
      {
        nameAr: 'المبني للمجهول الأساسي (Standard Passive)',
        formula: 'Object + be (بنفس زمن الجملة) + V3 + (by Subject)',
        exampleEn: 'The ministry publishes the exam schedule. → The exam schedule is published.',
        exampleAr: 'تنشر الوزارة جدول الامتحانات. ← يُنشر جدول الامتحانات.',
      },
      {
        nameAr: 'المبني للمجهول غير الشخصي — الشكل الأول (It is + V3 + that...)',
        formula: 'It + is/was + said/believed/known + that + clause',
        exampleEn: 'People say that English is easy. → It is said that English is easy.',
        exampleAr: 'يقال إن الإنجليزية سهلة.',
      },
      {
        nameAr: 'المبني للمجهول غير الشخصي — الشكل الثاني (Subject + is + V3 + to + V1)',
        formula: 'Subject + is/are + V3 + to + V1 / to have + V3',
        exampleEn: 'English is said to be easy.',
        exampleAr: 'يُقال عن الإنجليزية أنها سهلة.',
      },
    ],
    examTipsAr: [
      'حدّد زمن الفعل الأصلي أولاً لأن فعل (be) يأخذ نفس زمن الفعل الأصلي تماماً.',
      'انتبه لتوافق المفرد والجمع مع المفعول به الجديد (is/are أو was/were).',
      'في Impersonal Passive، إذا كان الفعل بعد that في الماضي استخدم (to have + V3).',
    ],
    faqs: [
      {
        q: 'متى نستخدم to have + V3 بدل to + V1 في Impersonal Passive؟',
        a: 'نستخدم to have + V3 عندما يكون فعل الجملة التابعة بعد that في الماضي (Past Simple / Present Perfect) بينما فعل النقل في المضارع.',
      },
    ],
  },
  {
    slug: 'reported-speech',
    titleAr: 'شرح قاعدة الكلام المنقول (Reported Speech) للتوجيهي',
    titleEn: 'Reported Speech Rules for Tawjihi English',
    metaDescAr:
      'شرح شامل لقاعدة الكلام المنقول (Reported Speech) وتحويل الأزمنة والضمائر وظروف الزمان والمكان لطلاب التوجيهي الأكاديمي والمتقدم وBTEC.',
    metaDescEn: 'Master Reported Speech tense backshift, pronouns, and time changes for Tawjihi.',
    keywordsAr: ['الكلام المنقول', 'Reported Speech', 'شرح انجليزي', 'توجيهي متقدم', 'انجليزي اكاديمي'],
    keywordsEn: ['Reported Speech Tawjihi', 'Indirect Speech'],
    badgeAr: 'قواعد التوجيهي • التحويل',
    summaryAr:
      'عند نقل كلام شخص آخر بصيغة الماضي (said / told)، نقوم بإرجاع الزمن درجة واحدة للخلف وتغيير الضمائر وظروف الزمان والمكان.',
    summaryEn: 'Convert direct statements into reported speech accurately for Tawjihi exams.',
    rules: [
      {
        nameAr: 'تحويل الأزمنة (Tense Backshift)',
        formula: 'V1 → V2 | V2 → had + V3 | will → would | can → could',
        exampleEn: '"I finished my homework," Ali said. → Ali said that he had finished his homework.',
        exampleAr: 'قال علي إنه أنهى واجبه.',
      },
      {
        nameAr: 'تحويل الظروف (Time & Place)',
        formula: 'today → that day | yesterday → the day before | tomorrow → the next day',
        exampleEn: '"I will travel tomorrow." → He said he would travel the following day.',
        exampleAr: 'قال إنه سيسافر في اليوم التالي.',
      },
    ],
    examTipsAr: [
      'لا تنسَ تحويل ضمائر المتكلم والمخاطب (I, my, me, we, you) حسب المتكلم والمخاطب.',
      'انتبه أن (told) تحتاج مفعول به بعدها (told me)، أما (said) فلا يلحقها مفعول به مباشر.',
    ],
    faqs: [
      {
        q: 'هل يتغير الزمن إذا كان فعل القول مضارعاً (says)؟',
        a: 'لا، إذا جاء فعل القول بصيغة المضارع (says / tells) تبقى الأزمنة كما هي وتتغير الضمائر فقط.',
      },
    ],
  },
  {
    slug: 'cleft-sentences',
    titleAr: 'شرح جمل التوكيد (Cleft Sentences) للتوجيهي وBTEC',
    titleEn: 'Cleft Sentences Guide for Tawjihi & BTEC',
    metaDescAr:
      'شرح قاعدة جمل التوكيد Cleft Sentences في اللغة الإنجليزية للتوجيهي الأكاديمي والمتقدم وBTEC مع أمثلة وزارية محلولة.',
    metaDescEn: 'Learn It-clefts and Wh-clefts (Cleft Sentences) for Tawjihi and BTEC exams.',
    keywordsAr: ['جمل التوكيد', 'Cleft Sentences', 'شرح انجليزي BTEC', 'انجليزي متقدم', 'توجيهي'],
    keywordsEn: ['Cleft Sentences Tawjihi', 'BTEC English Cleft Sentences'],
    badgeAr: 'قواعد مشتركة • التوكيد',
    summaryAr:
      'تُستخدم جمل التوكيد لإبراز جزء معيّن من الجملة (الشخص، الشيء، الزمان، أو المكان)، وهي من أكثر القواعد تكراراً في امتحانات التوجيهي وBTEC.',
    summaryEn: 'Emphasize specific information in a sentence using Cleft Sentences.',
    rules: [
      {
        nameAr: 'التوكيد باستخدام It is / It was',
        formula: 'It + is/was + [الجزء المؤكَّد] + who/that/which/where/when + باقي الجملة',
        exampleEn: 'Queen Rania opened the museum in 2010. → It was in 2010 that Queen Rania opened the museum.',
        exampleAr: 'في عام 2010 افتتحت الملكة رانيا المتحف.',
      },
      {
        nameAr: 'التوكيد باستخدام The person / The thing / The year',
        formula: 'The person who / The thing that / The place where ... + is/was + [الجزء المؤكَّد]',
        exampleEn: 'The person who invented the compass was a scientist.',
        exampleAr: 'الشخص الذي اخترع البوصلة كان عالماً.',
      },
    ],
    examTipsAr: [
      'طابق زمن (is/was) مع زمن الفعل الأصلي في الجملة.',
      'عند استخدام (The year when) أو (The place where)، احذف حرف الجر مثل (in/at/on) قبل السنة أو المكان.',
    ],
    faqs: [
      {
        q: 'ما الضمير الموصول المناسب للعاقل في Cleft Sentences؟',
        a: 'نستخدم (who) أو (that) للعاقل، و(which) أو (that) لغير العاقل، و(when) للزمان، و(where) للمكان.',
      },
    ],
  },
  {
    slug: 'conditionals',
    titleAr: 'شرح الجمل الشرطية (Conditionals 0, 1, 2, 3 & Mixed)',
    titleEn: 'Conditionals (Zero, First, Second, Third & Mixed)',
    metaDescAr:
      'شرح جميع حالات الجمل الشرطية (If Clauses & Unless) للتوجيهي الأكاديمي والإنجليزي المتقدم وBTEC مع أمثلة وزارية.',
    metaDescEn: 'Master all conditional types and Unless rewrites for Jordan Tawjihi.',
    keywordsAr: ['الجمل الشرطية', 'Conditionals', 'Unless', 'انجليزي متقدم', 'توجيهي اكاديمي'],
    keywordsEn: ['Conditionals Tawjihi', 'If clauses'],
    badgeAr: 'قواعد التوجيهي • الشرط',
    summaryAr:
      'تعبّر الجمل الشرطية عن الحقائق والاحتمالات المستقبلية والمواقف الخيالية والندم الماضي، وتأتي في الامتحان إما ملء فراغ أو إعادة كتابة بـ Unless / Provided that.',
    summaryEn: 'Understand all conditional sentences and unless transformations.',
    rules: [
      {
        nameAr: 'الحالة الصفرية والأولى (Zero & First Conditional)',
        formula: 'If + V1, V1 (حقيقة) | If + V1, will + V1 (محتمل)',
        exampleEn: 'If you study consistently, you will pass with distinction.',
        exampleAr: 'إذا درست باستمرار، ستنجح بامتياز.',
      },
      {
        nameAr: 'الحالة الثانية والثالثة (Second & Third Conditional)',
        formula: 'If + V2, would + V1 | If + had + V3, would have + V3',
        exampleEn: 'If they had prepared earlier, they would have won.',
        exampleAr: 'لو استعدوا مبكراً، لفازوا.',
      },
    ],
    examTipsAr: [
      'كلمة (Unless) تعني (If not)، لذا الفعل بعدها يكون مثبتاً دائماً.',
      'في الحالة الثانية نستخدم (were) مع جميع الضمائر في الصيغة الرسمية (If I were you).',
    ],
    faqs: [
      {
        q: 'كيف نحوّل جملة من If not إلى Unless؟',
        a: 'نحذف If والنفي (not/don’t/didn’t)، ونضع Unless مع إرجاع الفعل للحالة المثبتة بنفس الزمن.',
      },
    ],
  },
  {
    slug: 'relative-clauses',
    titleAr: 'شرح الجمل الموصولة (Defining & Non-Defining Relative Clauses)',
    titleEn: 'Relative Clauses Guide for Tawjihi',
    metaDescAr:
      'شرح الجمل الموصولة المعرّفة وغير المعرّفة (who, which, whose, where, when) في اللغة الإنجليزية لطلاب التوجيهي وBTEC.',
    metaDescEn: 'Defining and non-defining relative clauses explained for Jordan Tawjihi.',
    keywordsAr: ['الجمل الموصولة', 'Relative Clauses', 'ضمائر الوصل', 'شرح انجليزي', 'توجيهي'],
    keywordsEn: ['Relative Clauses', 'Defining vs Non-defining'],
    badgeAr: 'قواعد التوجيهي • ضمائر الوصل',
    summaryAr:
      'تُستخدم ضمائر الوصل لربط جملتين وتوضيح الاسم الموصوف، مع قاعدة مهمة حول متى تُستخدم الفواصل ومتى يُمنع استخدام (that).',
    summaryEn: 'Connect clauses cleanly using relative pronouns and proper comma rules.',
    rules: [
      {
        nameAr: 'الجمل الموصولة المعرّفة (Defining)',
        formula: 'No commas — يمكن استخدام that بدل who/which',
        exampleEn: 'The student who answered the question won the prize.',
        exampleAr: 'الطالب الذي أجاب عن السؤال فاز بالجائزة.',
      },
      {
        nameAr: 'الجمل الموصولة غير المعرّفة (Non-Defining)',
        formula: 'With commas — يُمنع استخدام that تماماً',
        exampleEn: 'Petra, which is in southern Jordan, attracts millions of tourists.',
        exampleAr: 'البتراء، التي تقع في جنوب الأردن، تجذب ملايين السياح.',
      },
    ],
    examTipsAr: [
      'إذا وجدت فراغاً بعد فاصلة (,)، استبعد خيار (that) فوراً.',
      'نستخدم (whose) للملكية عندما يأتي بعدها اسم مباشر (whose car / whose book).',
    ],
    faqs: [
      {
        q: 'متى نستخدم where ومتى نستخدم which مع المكان؟',
        a: 'نستخدم (where) إذا كان المكان ظرفاً (وقع فيه الحدث ولا يوجد حرف جر مكان مثل in/at)، ونستخدم (which) إذا جاء المكان كفاعل أو مفعول به أو مع حرف جر.',
      },
    ],
  },
  {
    slug: 'wish-if-only',
    titleAr: 'شرح قاعدة التمني والندم (Wish & If Only) للتوجيهي',
    titleEn: 'Wish & If Only Grammar Guide',
    metaDescAr:
      'شرح قاعدة التمني في الحاضر والندم على الماضي باستخدام Wish و If Only لطلاب التوجيهي الأكاديمي والمتقدم.',
    metaDescEn: 'Express present wishes and past regrets accurately with Wish and If Only.',
    keywordsAr: ['التمني والندم', 'Wish If only', 'انجليزي متقدم', 'توجيهي اكاديمي'],
    keywordsEn: ['Wish and If only', 'Tawjihi grammar'],
    badgeAr: 'قواعد التوجيهي • التمني والندم',
    summaryAr:
      'قاعدة Wish / If only تعتمد على عكس حالة الجملة الأصلية (المثبت يصبح منفياً والعكس) وإرجاع الزمن خطوة للخلف.',
    summaryEn: 'Master present wishes (V2) and past regrets (had + V3) for Tawjihi exams.',
    rules: [
      {
        nameAr: 'التمني في الحاضر (Present Wish)',
        formula: 'I wish / If only + Subject + V2 (أو didn’t + V1)',
        exampleEn: 'I don’t know the answer. → I wish I knew the answer.',
        exampleAr: 'لا أعرف الإجابة. ← أتمنى لو أنني أعرف الإجابة.',
      },
      {
        nameAr: 'الندم على الماضي (Past Regret)',
        formula: 'I wish / If only + Subject + had + V3 (أو hadn’t + V3)',
        exampleEn: 'I didn’t revise well. → If only I had revised well.',
        exampleAr: 'لم أراجع جيداً. ← ليتني راجعت جيداً.',
      },
    ],
    examTipsAr: [
      'تذكّر دائماً عكس الإثبات والنفي عند إعادة الكتابة.',
      'وجود كلمة (regret + V-ing) في الجملة الأصلية يدل على ندم ماضٍ فنستخدم (had / hadn’t + V3).',
    ],
    faqs: [
      {
        q: 'هل يجوز استخدام was أو were بعد I wish؟',
        a: 'نعم، لكن (were) هي الصيغة الأكثر رسمية والمعتمدة في الاختبارات الوزارية.',
      },
    ],
  },
  {
    slug: 'causative-modals',
    titleAr: 'شرح قاعدة السببية وأفعال المودال (Causative & Modals)',
    titleEn: 'Causative (Have/Get) & Modals for Tawjihi',
    metaDescAr:
      'شرح قاعدة السببية (have/get something done) وأفعال المودال والاستنتاج والفرق بين used to و be used to للتوجيهي.',
    metaDescEn: 'Causative verbs, modals of deduction, and used to / be used to for Tawjihi.',
    keywordsAr: ['السببية Causative', 'أفعال المودال Modals', 'used to', 'انجليزي متقدم', 'توجيهي'],
    keywordsEn: ['Causative have get', 'Modals of deduction'],
    badgeAr: 'قواعد التوجيهي • السببية والمودال',
    summaryAr:
      'تُستخدم السببية عندما يقوم شخص آخر بالعمل نيابة عنك، بينما تعبّر أفعال المودال عن الاستنتاج (التأكد والاحتمال والاستحالة) والضرورة.',
    summaryEn: 'Learn causative structures and modal verbs for deduction and habits.',
    rules: [
      {
        nameAr: 'قاعدة السببية (Causative)',
        formula: 'Subject + have/has/had/get + Object + V3',
        exampleEn: 'I had my laptop repaired yesterday.',
        exampleAr: 'قمت بإصلاح حاسوبي المحمول (عند فني) أمس.',
      },
      {
        nameAr: 'أفعال الاستنتاج (Modals of Deduction)',
        formula: 'must (متأكد) | might (محتمل) | can’t (مستحيل)',
        exampleEn: 'He must be tired after studying for six hours.',
        exampleAr: 'لا بد أنه متعب بعد الدراسة لست ساعات.',
      },
    ],
    examTipsAr: [
      'في السببية، المفعول به يقع دائماً بين have/get وبين التصريف الثالث V3.',
      'بعد (be used to / get used to) نستخدم دائماً (V-ing) أو اسماً.',
    ],
    faqs: [
      {
        q: 'ما الفرق بين used to و be used to؟',
        a: 'used to + V1 تعبر عن عادة قديمة انتهت في الماضي، بينما am/is/are used to + V-ing تعبر عن شيء مألوف ومعتاد عليه في الحاضر.',
      },
    ],
  },
  {
    slug: 'comparatives-linking',
    titleAr: 'شرح المقارنة والتفضيل وأدوات الربط (Comparatives & Linking)',
    titleEn: 'Comparatives, Superlatives & Linking Words',
    metaDescAr:
      'شرح قاعدة المقارنة والتفضيل (as...as / more / less) وأدوات الربط في كتابة التعبير لطلاب التوجيهي الأكاديمي والمتقدم وBTEC.',
    metaDescEn: 'Master comparative rewrites and essay linking words for Tawjihi.',
    keywordsAr: ['المقارنة والتفضيل', 'أدوات الربط', 'تعبير انجليزي توجيهي', 'انجليزي اكاديمي'],
    keywordsEn: ['Comparatives Tawjihi', 'Linking words essay'],
    badgeAr: 'قواعد وكتابة • المقارنة والربط',
    summaryAr:
      'يتكرر سؤال إعادة كتابة المقارنة (as...as ↔ not as...as ↔ more/less than) في امتحانات التوجيهي، كما ترفع أدوات الربط علامة التعبير بشكل مباشر.',
    summaryEn: 'Rewrite comparative sentences accurately and upgrade your essay coherence.',
    rules: [
      {
        nameAr: 'إعادة كتابة المقارنة (Comparison Rewrites)',
        formula: 'A is more/less + adj + than B ↔ B is not as + adj + as A',
        exampleEn: 'Math is more difficult than Art. → Art is not as difficult as Math.',
        exampleAr: 'الرياضيات أصعب من الفن. ← الفن ليس بصعوبة الرياضيات.',
      },
      {
        nameAr: 'أدوات الربط والتناقض (Linking Words)',
        formula: 'However / Although + جملة | Despite / In spite of + اسم أو V-ing',
        exampleEn: 'Despite the difficulty of the exam, she scored 98%.',
        exampleAr: 'رغم صعوبة الامتحان، حصلت على 98%.',
      },
    ],
    examTipsAr: [
      'إذا بدأت الجملة بالاسم الثاني في المقارنة، غيّر الصفة إلى العكس أو استخدم not as...as.',
      'يأتي بعد (Despite / In spite of) اسم أو V-ing، بينما يأتي بعد (Although) فاعل وفعل.',
    ],
    faqs: [
      {
        q: 'هل يمكن استخدام (more) مع صفة قصيرة؟',
        a: 'لا، الصفات القصيرة تأخذ (-er / -est) أما الصفات الطويلة فتأخذ (more/less / the most/the least).',
      },
    ],
  },
];

export function getGrammarTopicBySlug(slug: string): GrammarTopicPageData | undefined {
  return ENGLISH_GRAMMAR_TOPICS.find((t) => t.slug === slug);
}

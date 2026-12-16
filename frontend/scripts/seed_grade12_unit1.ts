import { PrismaClient, TrackType } from '@prisma/client';

const prisma = new PrismaClient();

const COURSE_ID = 'grade12-advanced-english-hn12';
const QUIZ_ID = 'quiz-hn12-unit1-comprehensive';

interface QuestionSeed {
  textAr: string;
  textEn: string;
  explanationAr: string;
  explanationEn: string;
  choices: { textAr: string; textEn: string; isCorrect: boolean }[];
}

interface LessonSeed {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  durationMinutes: number;
  isFreeTrial: boolean;
  explanationAr: string;
  explanationEn: string;
  questions: QuestionSeed[];
}

interface UnitSeed {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  lessons: LessonSeed[];
}

const units: UnitSeed[] = [
  {
    id: 'hn12-u1-reading-vocab',
    order: 1,
    titleAr: 'الوحدة الأولى: الهوية — القراءة والمفردات',
    titleEn: 'Unit 1: Identity — Reading & Vocabulary',
    lessons: [
      {
        id: 'hn12-u1-l1-language-worldview',
        order: 1,
        titleAr: 'القراءة 1: هل تغيّر اللغة نظرتك للعالم؟ (النسبية اللغوية)',
        titleEn: 'Reading 1: Language & Worldview (Linguistic Relativity)',
        durationMinutes: 35,
        isFreeTrial: true,
        explanationAr: `
<div class="space-y-6">
  <div class="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
    <h4 class="font-bold text-cyan-300 mb-2">الفكرة المحورية للدرس (فرضية سابير-وورف / النسبية اللغوية)</h4>
    <p>يناقش الدرس فكرة <strong>النسبية اللغوية (Linguistic Relativity)</strong>، والتي تفترض أن اللغة التي يتحدث بها الإنسان تؤثر في طريقة إدراكه وتصوره للعالم من حوله.</p>
  </div>

  <h4 class="font-bold text-lg text-white">أبرز الأمثلة العلمية في الدرس</h4>
  <ul class="list-disc ps-6 space-y-2">
    <li><strong>لهجات الإنويت (Inuit):</strong> يمتلك متحدثو هذه اللهجات مفردات دقيقة ومتنوعة للتمييز بين حالات الثلج والجليد المختلفة لأنها جزء أساسي من بيئتهم اليومية، مما يجعلهم يدركون (<em>perceive</em>) ويميزون (<em>recognise</em>) الفروق الدقيقة بينها بشكل أسرع.</li>
    <li><strong>لغة غوغو ييميثير (Guugu Yimithirr) في أستراليا:</strong> يعتمد متحدثوها على الاتجاهات الجغرافية الأربعة (الشمال، الجنوب، الشرق، الغرب) بدلاً من الاتجاهات النسبية (أمام/خلف/يمين/يسار)، مما يمنحهم قدرة فائقة على تحديد الاتجاهات فوراً.</li>
    <li><strong>تأثير الجنس النحوي (الإسبانية والألمانية):</strong> كلمة "جسر" (bridge) مذكرة في الإسبانية ومؤنثة في الألمانية؛ وقد أظهرت أبحاث الإدراك أن المتحدثين بالإسبانية يصفون الجسر بصفات مثل القوة والحجم، بينما يميل متحدثو الألمانية إلى وصفه بالجمال والأناقة.</li>
    <li><strong>الألوان والثقافة:</strong> تختلف اللغات في تقسيم الألوان (مثل جمع الأزرق والأخضر في كلمة واحدة في بعض اللغات)، كما ترتبط ألوان مثل الأزرق أو الأخضر بدلالات ثقافية مختلفة كالحسد أو الغيرة.</li>
    <li><strong>ثنائيو اللغة والشخصية:</strong> أشارت دراسة على متحدثي الإسبانية والإنجليزية أن الشخص قد يشعر بتغيّر طفيف في هويته أو أسلوب شخصيته عند التبديل بين لغتين.</li>
  </ul>

  <h4 class="font-bold text-lg text-white">أفعال التفكير والفهم (Verbs for Thinking &amp; Understanding)</h4>
  <table>
    <thead>
      <tr><th>الفعل</th><th>المعنى بالعربية</th><th>ملاحظة الاستخدام</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>perceive</strong></td><td>يدرك / يلاحظ</td><td>إدراك الأشياء بالحواس أو العقل</td></tr>
      <tr><td><strong>recognise</strong></td><td>يميز / يتعرف على</td><td>إدراك أهمية شيء أو تمييزه</td></tr>
      <tr><td><strong>conceive</strong></td><td>يتصور / يتخيل</td><td>بناء فكرة أو تصور ذهني</td></tr>
      <tr><td><strong>assume</strong></td><td>يفترض</td><td>الاعتقاد بشيء دون دليل قاطع</td></tr>
      <tr><td><strong>deduce</strong></td><td>يستنتج</td><td>الوصول إلى نتيجة من خلال معطيات</td></tr>
      <tr><td><strong>conclude</strong></td><td>يستخلص / يختم</td><td>الوصول إلى حكم نهائي بعد تحليل</td></tr>
      <tr><td><strong>comprehend</strong></td><td>يفهم / يستوعب</td><td>فهم فكرة معقدة بعمق</td></tr>
      <tr><td><strong>grasp</strong></td><td>يدرك / يستوعب بسرعة</td><td>فهم فكرة أو معنى بشكل كامل</td></tr>
      <tr><td><strong>reflect</strong></td><td>يعكس</td><td>إظهار الثقافة أو الفكر في اللغة</td></tr>
      <tr><td><strong>consider</strong></td><td>يتأمل / يأخذ بعين الاعتبار</td><td>التفكير بجدية في احتمال معين</td></tr>
    </tbody>
  </table>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <div class="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
    <h4 class="font-bold text-cyan-300 mb-2">Core Concept: Linguistic Relativity (Sapir-Whorf Hypothesis)</h4>
    <p>This lesson explores how the language we speak can shape the way we <strong>perceive</strong> and <strong>conceive</strong> the world around us.</p>
  </div>

  <h4 class="font-bold text-lg text-white">Key Cross-Linguistic Examples</h4>
  <ul class="list-disc ps-6 space-y-2">
    <li><strong>Inuit Dialects:</strong> Rather than one single language, Inuit varieties contain nuanced terms for different snow and ice conditions due to their vital everyday importance.</li>
    <li><strong>Guugu Yimithirr (Australia):</strong> Speakers use cardinal directions (north, south, east, west) instead of relative terms (left/right/in front of), giving them remarkable spatial orientation.</li>
    <li><strong>Grammatical Gender (Spanish vs. German):</strong> Because the word for "bridge" is masculine in Spanish and feminine in German, speakers tend to describe bridges with contrasting adjectives (e.g., strong/big vs. elegant/beautiful).</li>
    <li><strong>Colour &amp; Culture:</strong> Languages divide the colour spectrum differently and attach distinct cultural associations (such as jealousy or envy) to specific colours.</li>
    <li><strong>Bilingual Identity:</strong> Research on bilingual speakers suggests people may feel a subtle shift in personality when switching between languages.</li>
  </ul>

  <h4 class="font-bold text-lg text-white">Verbs for Thinking &amp; Understanding</h4>
  <table>
    <thead>
      <tr><th>Verb</th><th>Arabic Meaning</th><th>Usage Note</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>perceive</strong></td><td>يدرك</td><td>Notice or interpret through senses/mind</td></tr>
      <tr><td><strong>recognise</strong></td><td>يميز</td><td>Identify or acknowledge</td></tr>
      <tr><td><strong>conceive</strong></td><td>يتصور</td><td>Form a mental concept or idea</td></tr>
      <tr><td><strong>assume</strong></td><td>يفترض</td><td>Suppose without proof</td></tr>
      <tr><td><strong>deduce</strong></td><td>يستنتج</td><td>Reach a conclusion from evidence</td></tr>
      <tr><td><strong>conclude</strong></td><td>يستخلص</td><td>Arrive at a final judgement</td></tr>
      <tr><td><strong>comprehend</strong></td><td>يفهم</td><td>Understand fully</td></tr>
      <tr><td><strong>grasp</strong></td><td>يستوعب</td><td>Seize the meaning of something</td></tr>
      <tr><td><strong>reflect</strong></td><td>يعكس</td><td>Show or mirror culture/thought</td></tr>
      <tr><td><strong>consider</strong></td><td>يتأمل / يعتبر</td><td>Think carefully about a possibility</td></tr>
    </tbody>
  </table>
</div>`,
        questions: [
          {
            textAr: 'أي من الأفعال التالية لا يُكمل الجملة بشكل صحيح؟ "Because you had lived in Brazil, I ______ you spoke Portuguese."',
            textEn: 'Which verb does NOT complete the sentence correctly? "Because you had lived in Brazil, I ______ you spoke Portuguese."',
            explanationAr: 'نستخدم assumed أو concluded للافتراض أو الاستنتاج، أما grasped فتعني "استوعب فكرة" ولا تناسب هذا السياق.',
            explanationEn: '"Assumed" and "concluded" fit inferring a fact, whereas "grasped" means understanding a difficult idea.',
            choices: [
              { textAr: 'grasped', textEn: 'grasped', isCorrect: true },
              { textAr: 'assumed', textEn: 'assumed', isCorrect: false },
              { textAr: 'concluded', textEn: 'concluded', isCorrect: false },
            ],
          },
          {
            textAr: 'أي من الأفعال التالية لا يُكمل الجملة بشكل صحيح؟ "It is hard to ______ how much the world is likely to change in the next 50 years."',
            textEn: 'Which verb does NOT complete the sentence correctly? "It is hard to ______ how much the world is likely to change in the next 50 years."',
            explanationAr: 'كلا الفعلين comprehend و conceive يعنيان الفهم أو التصور، بينما reflect تعني يعكس.',
            explanationEn: '"Comprehend" and "conceive" mean to understand or imagine; "reflect" means to mirror or show.',
            choices: [
              { textAr: 'comprehend', textEn: 'comprehend', isCorrect: false },
              { textAr: 'conceive', textEn: 'conceive', isCorrect: false },
              { textAr: 'reflect', textEn: 'reflect', isCorrect: true },
            ],
          },
          {
            textAr: 'أي من الأفعال التالية لا يُكمل الجملة بشكل صحيح؟ "They failed to ______ just how important the decision was."',
            textEn: 'Which verb does NOT complete the sentence correctly? "They failed to ______ just how important the decision was."',
            explanationAr: 'recognise و grasp تعنيان إدراك أهمية الشيء، بينما assume تعني الافتراض ولا تناسب المعنى.',
            explanationEn: '"Recognise" and "grasp" fit realising importance; "assume" does not.',
            choices: [
              { textAr: 'recognise', textEn: 'recognise', isCorrect: false },
              { textAr: 'assume', textEn: 'assume', isCorrect: true },
              { textAr: 'grasp', textEn: 'grasp', isCorrect: false },
            ],
          },
          {
            textAr: 'أي من الأفعال التالية لا يُكمل الجملة بشكل صحيح؟ "With difficulty, he managed to ______ what she was trying to explain."',
            textEn: 'Which verb does NOT complete the sentence correctly? "With difficulty, he managed to ______ what she was trying to explain."',
            explanationAr: 'comprehend و grasp تعنيان استيعاب الشرح، أما assume فلا تناسب سياق فهم التفسير.',
            explanationEn: '"Comprehend" and "grasp" mean understand an explanation; "assume" means suppose.',
            choices: [
              { textAr: 'assume', textEn: 'assume', isCorrect: true },
              { textAr: 'comprehend', textEn: 'comprehend', isCorrect: false },
              { textAr: 'grasp', textEn: 'grasp', isCorrect: false },
            ],
          },
          {
            textAr: 'ما السبب في أن فكرة امتلاك الإنويت لمئات الكلمات للثلج تُعدّ أسطورة جزئياً؟',
            textEn: 'Why is the claim that the Inuit have hundreds of words for snow considered partly a myth?',
            explanationAr: 'لأنه لا توجد لغة واحدة للإنويت، بل مجموعة لهجات متنوعة تملك طرقاً أكثر للتمييز بين أنواع الثلج.',
            explanationEn: 'Because there is no single Inuit language, but rather a variety of dialects.',
            choices: [
              { textAr: 'الثلج ليس مهماً في حياتهم', textEn: 'Snow is not vital to their lives', isCorrect: false },
              { textAr: 'لا توجد لغة واحدة للإنويت بل لهجات متعددة', textEn: 'There is no single Inuit language, but a variety of dialects', isCorrect: true },
              { textAr: 'يعيشون في مناخات دافئة', textEn: 'They live in warmer climates', isCorrect: false },
              { textAr: 'لا يميزون بين أنواع الجليد', textEn: 'They cannot distinguish types of ice', isCorrect: false },
            ],
          },
          {
            textAr: 'ماذا تعني فرضية سابير-وورف (Sapir-Whorf hypothesis)؟',
            textEn: 'What does the Sapir-Whorf hypothesis describe?',
            explanationAr: 'تشير إلى مفهوم النسبية اللغوية: أن اللغة التي نتحدثها تؤثر في طريقة تصورنا وفهمنا للعالم.',
            explanationEn: 'It refers to linguistic relativity: how language shapes the way we view the world.',
            choices: [
              { textAr: 'طريقة تجمد المياه', textEn: 'How frozen water is formed', isCorrect: false },
              { textAr: 'مفهوم النسبية اللغوية وتأثير اللغة على الإدراك', textEn: 'The concept of linguistic relativity', isCorrect: true },
              { textAr: 'تنوع لهجات الإنويت فقط', textEn: 'The variety of Inuit dialects only', isCorrect: false },
              { textAr: 'عدد كلمات الثلج في الإنجليزية', textEn: 'The number of snow words in English', isCorrect: false },
            ],
          },
          {
            textAr: 'بم يتميز متحدثو لغة Guugu Yimithirr عند وصف موقع شخص ما؟',
            textEn: 'How do speakers of Guugu Yimithirr describe a person’s location?',
            explanationAr: 'يستخدمون الاتجاهات الأربعة (شمال، جنوب، شرق، غرب) بدلاً من أمام أو خلف.',
            explanationEn: 'They use cardinal directions (north, south, east, west).',
            choices: [
              { textAr: 'عبارات مثل أمام وخلف', textEn: 'Terms like "in front of" or "behind"', isCorrect: false },
              { textAr: 'الاتجاهات الأصلية: شمال، جنوب، شرق، غرب', textEn: 'Cardinal directions: north, south, east, and west', isCorrect: true },
              { textAr: 'الأرقام والقياسات الدقيقة', textEn: 'Standard numbers and measurements', isCorrect: false },
              { textAr: 'الصفات المذكرة والمؤنثة', textEn: 'Masculine and feminine adjectives', isCorrect: false },
            ],
          },
          {
            textAr: 'ما الجنس النحوي لكلمة "bridge" (جسر) في اللغة الإسبانية؟',
            textEn: 'In Spanish, the word for "bridge" is grammatically:',
            explanationAr: 'كلمة الجسر في الإسبانية مذكر (masculine)، وفي الألمانية مؤنث (feminine).',
            explanationEn: 'In Spanish "el puente" is masculine, while in German "die Brücke" is feminine.',
            choices: [
              { textAr: 'مذكر (masculine)', textEn: 'masculine', isCorrect: true },
              { textAr: 'مؤنث (feminine)', textEn: 'feminine', isCorrect: false },
              { textAr: 'محايد (neutral)', textEn: 'neutral', isCorrect: false },
              { textAr: 'جمع (plural)', textEn: 'plural', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l2-expressions-opinion-adj',
        order: 2,
        titleAr: 'التعبيرات الثابتة (Fixed Expressions) وصفات الرأي (Opinion Adjectives)',
        titleEn: 'Fixed Expressions & Opinion Adjectives',
        durationMinutes: 30,
        isFreeTrial: true,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">أولاً: التعبيرات الثابتة (Fixed Expressions)</h4>
  <table>
    <thead>
      <tr><th>التعبير</th><th>المعنى بالإنجليزية</th><th>المعنى بالعربية</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>what makes someone tick</strong></td><td>Makes us behave in a certain way</td><td>ما يحفّز الشخص / ما يدفعه للتصرف بطريقة معينة</td></tr>
      <tr><td><strong>be wild about</strong></td><td>Be crazy about something</td><td>مولع بـ / شغوف جداً بـ</td></tr>
      <tr><td><strong>get a kick out of</strong></td><td>Feel excitement and enjoyment</td><td>يستمتع بـ / يجد متعة كبيرة في</td></tr>
      <tr><td><strong>set great store by</strong></td><td>Consider something to be important</td><td>يُولي أهمية كبيرة لـ / يقدّر عالياً</td></tr>
      <tr><td><strong>be in line with</strong></td><td>Match with</td><td>يتماشى مع / يتوافق مع</td></tr>
      <tr><td><strong>plump for</strong></td><td>Choose</td><td>يختار (بعد تفكير) / يقع اختياره على</td></tr>
      <tr><td><strong>say a lot about</strong></td><td>Reveal our traits</td><td>يعكس الكثير عن شخصيتنا</td></tr>
      <tr><td><strong>not be that into</strong></td><td>Not be very keen on something</td><td>غير مهتم كثيراً بـ / لا يميل إلى</td></tr>
      <tr><td><strong>click with</strong></td><td>Hit it off with someone</td><td>ينسجم مع / يتآلف بسرعة مع</td></tr>
    </tbody>
  </table>

  <h4 class="font-bold text-lg text-white">ثانياً: صفات الرأي والشخصية (Opinion Adjectives)</h4>
  <table>
    <thead>
      <tr><th>الصفة</th><th>المعنى</th><th>مثال توضيحي</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>capable</strong></td><td>قادر / كفؤ</td><td>She is a highly capable teacher.</td></tr>
      <tr><td><strong>compassionate</strong></td><td>رحيم / متعاطف</td><td>The compassionate doctor listens to patients.</td></tr>
      <tr><td><strong>dedicated</strong></td><td>متفانٍ / مخلص</td><td>He is a dedicated employee who finishes on time.</td></tr>
      <tr><td><strong>defensive</strong></td><td>دفاعي / متخذ موقفاً دفاعياً</td><td>Try not to be so defensive about feedback.</td></tr>
      <tr><td><strong>enthusiastic</strong></td><td>متحمس</td><td>The students were enthusiastic about the science fair.</td></tr>
      <tr><td><strong>passionate</strong></td><td>شغوف / عاطفي</td><td>Ali is passionate about programming.</td></tr>
      <tr><td><strong>resilient</strong></td><td>مرن / صامد / سريع التعافي</td><td>Children are often remarkably resilient.</td></tr>
      <tr><td><strong>self-aware</strong></td><td>واعٍ بذاته / مدرك لنفسه</td><td>A self-aware leader knows their strengths.</td></tr>
      <tr><td><strong>tough</strong></td><td>صلب / قوي / صارم</td><td>It was a tough race, but they finished.</td></tr>
      <tr><td><strong>trustworthy</strong></td><td>جدير بالثقة / أمين</td><td>You can share secrets with a trustworthy friend.</td></tr>
      <tr><td><strong>underconfident</strong></td><td>يفتقر إلى الثقة بالنفس</td><td>The underconfident speaker spoke quietly.</td></tr>
    </tbody>
  </table>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. Fixed Expressions</h4>
  <table>
    <thead>
      <tr><th>Expression</th><th>Meaning</th><th>Arabic</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>what makes someone tick</strong></td><td>Makes us behave in a certain way</td><td>ما يحفز الشخص</td></tr>
      <tr><td><strong>be wild about</strong></td><td>Be crazy about something</td><td>مولع بـ / شغوف جداً</td></tr>
      <tr><td><strong>get a kick out of</strong></td><td>Feel excitement and enjoyment</td><td>يستمتع بـ</td></tr>
      <tr><td><strong>set great store by</strong></td><td>Consider something to be important</td><td>يُولي أهمية كبيرة لـ</td></tr>
      <tr><td><strong>be in line with</strong></td><td>Match with</td><td>يتماشى مع</td></tr>
      <tr><td><strong>plump for</strong></td><td>Choose</td><td>يختار</td></tr>
      <tr><td><strong>say a lot about</strong></td><td>Reveal our traits</td><td>يعكس الكثير عن</td></tr>
      <tr><td><strong>not be that into</strong></td><td>Not be very keen on something</td><td>غير مهتم كثيراً بـ</td></tr>
      <tr><td><strong>click with</strong></td><td>Hit it off with someone</td><td>ينسجم مع</td></tr>
    </tbody>
  </table>

  <h4 class="font-bold text-lg text-white">2. Opinion Adjectives</h4>
  <table>
    <thead>
      <tr><th>Adjective</th><th>Arabic</th><th>Example</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>capable</strong></td><td>قادر / كفؤ</td><td>She is a highly capable teacher.</td></tr>
      <tr><td><strong>compassionate</strong></td><td>رحيم / متعاطف</td><td>The compassionate doctor listens to patients.</td></tr>
      <tr><td><strong>dedicated</strong></td><td>متفانٍ / مخلص</td><td>He is a dedicated employee.</td></tr>
      <tr><td><strong>defensive</strong></td><td>دفاعي</td><td>Try not to be so defensive.</td></tr>
      <tr><td><strong>enthusiastic</strong></td><td>متحمس</td><td>Students were enthusiastic about the fair.</td></tr>
      <tr><td><strong>passionate</strong></td><td>شغوف</td><td>Ali is passionate about programming.</td></tr>
      <tr><td><strong>resilient</strong></td><td>مرن / صامد</td><td>Children are often remarkably resilient.</td></tr>
      <tr><td><strong>self-aware</strong></td><td>واعٍ بذاته</td><td>A self-aware leader knows their weaknesses.</td></tr>
      <tr><td><strong>tough</strong></td><td>صلب / صارم</td><td>It was a tough race.</td></tr>
      <tr><td><strong>trustworthy</strong></td><td>جدير بالثقة</td><td>A trustworthy friend keeps secrets.</td></tr>
      <tr><td><strong>underconfident</strong></td><td>يفتقر إلى الثقة بالنفس</td><td>The underconfident speaker hesitated.</td></tr>
    </tbody>
  </table>
</div>`,
        questions: [
          {
            textAr: 'اختر حرف الجر الصحيح: "I really get a kick ______ of mystery stories."',
            textEn: 'Choose the correct preposition: "I really get a kick ______ of mystery stories."',
            explanationAr: 'التعبير الثابت هو get a kick out of بمعنى يستمتع بـ.',
            explanationEn: 'The fixed expression is "get a kick out of".',
            choices: [
              { textAr: 'about', textEn: 'about', isCorrect: false },
              { textAr: 'into', textEn: 'into', isCorrect: false },
              { textAr: 'out', textEn: 'out', isCorrect: true },
              { textAr: 'with', textEn: 'with', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر حرف الجر الصحيح: "She sets great store ______ good table manners."',
            textEn: 'Choose the correct preposition: "She sets great store ______ good table manners."',
            explanationAr: 'التعبير الثابت هو set great store by بمعنى يولي أهمية كبيرة لـ.',
            explanationEn: 'The fixed expression is "set great store by".',
            choices: [
              { textAr: 'out', textEn: 'out', isCorrect: false },
              { textAr: 'by', textEn: 'by', isCorrect: true },
              { textAr: 'with', textEn: 'with', isCorrect: false },
              { textAr: 'about', textEn: 'about', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر حرف الجر الصحيح: "Their salaries should be increased in line ______ inflation."',
            textEn: 'Choose the correct preposition: "Their salaries should be increased in line ______ inflation."',
            explanationAr: 'التعبير الثابت هو in line with بمعنى بما يتماشى مع.',
            explanationEn: 'The fixed expression is "in line with".',
            choices: [
              { textAr: 'into', textEn: 'into', isCorrect: false },
              { textAr: 'with', textEn: 'with', isCorrect: true },
              { textAr: 'by', textEn: 'by', isCorrect: false },
              { textAr: 'about', textEn: 'about', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر حرف الجر الصحيح: "Your results say a lot ______ how hard you must have worked."',
            textEn: 'Choose the correct preposition: "Your results say a lot ______ how hard you must have worked."',
            explanationAr: 'التعبير الثابت هو say a lot about.',
            explanationEn: 'The fixed expression is "say a lot about".',
            choices: [
              { textAr: 'about', textEn: 'about', isCorrect: true },
              { textAr: 'with', textEn: 'with', isCorrect: false },
              { textAr: 'out', textEn: 'out', isCorrect: false },
              { textAr: 'into', textEn: 'into', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر حرف الجر الصحيح: "I’m just not that ______ cooking, it’s too much effort."',
            textEn: 'Choose the correct preposition: "I’m just not that ______ cooking, it’s too much effort."',
            explanationAr: 'التعبير الثابت هو not that into بمعنى غير مهتم كثيراً بـ.',
            explanationEn: 'The fixed expression is "not that into".',
            choices: [
              { textAr: 'out', textEn: 'out', isCorrect: false },
              { textAr: 'with', textEn: 'with', isCorrect: false },
              { textAr: 'by', textEn: 'by', isCorrect: false },
              { textAr: 'into', textEn: 'into', isCorrect: true },
            ],
          },
          {
            textAr: 'اختر حرف الجر الصحيح: "I clicked ______ her straightaway and we’ve been friends ever since."',
            textEn: 'Choose the correct preposition: "I clicked ______ her straightaway and we’ve been friends ever since."',
            explanationAr: 'التعبير الثابت هو click with بمعنى ينسجم بسرعة مع شخص.',
            explanationEn: 'The fixed expression is "click with".',
            choices: [
              { textAr: 'into', textEn: 'into', isCorrect: false },
              { textAr: 'about', textEn: 'about', isCorrect: false },
              { textAr: 'with', textEn: 'with', isCorrect: true },
              { textAr: 'by', textEn: 'by', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر التعبير الصحيح: "Would you ______ a day out or a day in bed?"',
            textEn: 'Choose the correct expression: "Would you ______ a day out or a day in bed?"',
            explanationAr: 'plump for تعني يختار أو يفضّل بين خيارين.',
            explanationEn: '"Plump for" means to choose.',
            choices: [
              { textAr: 'get a kick out of', textEn: 'get a kick out of', isCorrect: false },
              { textAr: 'plump for', textEn: 'plump for', isCorrect: true },
              { textAr: 'click with', textEn: 'click with', isCorrect: false },
              { textAr: 'set great store by', textEn: 'set great store by', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الصفة الصحيحة: "A good teacher needs to be very ______, always taking the time to listen patiently."',
            textEn: 'Choose the correct adjective: "A good teacher needs to be very ______, always taking the time to listen patiently."',
            explanationAr: 'compassionate تعني رحيم ومتعاطف.',
            explanationEn: '"Compassionate" means showing care and sympathy.',
            choices: [
              { textAr: 'defensive', textEn: 'defensive', isCorrect: false },
              { textAr: 'compassionate', textEn: 'compassionate', isCorrect: true },
              { textAr: 'tough', textEn: 'tough', isCorrect: false },
              { textAr: 'underconfident', textEn: 'underconfident', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الصفة الصحيحة: "Children are often remarkably ______, bouncing back quickly after stressful experiences."',
            textEn: 'Choose the correct adjective: "Children are often remarkably ______, bouncing back quickly after stressful experiences."',
            explanationAr: 'resilient تعني مرن وصامد وسريع التعافي.',
            explanationEn: '"Resilient" means able to recover quickly from difficulties.',
            choices: [
              { textAr: 'resilient', textEn: 'resilient', isCorrect: true },
              { textAr: 'underconfident', textEn: 'underconfident', isCorrect: false },
              { textAr: 'defensive', textEn: 'defensive', isCorrect: false },
              { textAr: 'trustworthy', textEn: 'trustworthy', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الصفة الصحيحة: "You can safely share your deepest secrets with Sarah because she is an extremely ______ friend."',
            textEn: 'Choose the correct adjective: "You can safely share your deepest secrets with Sarah because she is an extremely ______ friend."',
            explanationAr: 'trustworthy تعني جدير بالثقة وأمين.',
            explanationEn: '"Trustworthy" means reliable and able to keep secrets.',
            choices: [
              { textAr: 'defensive', textEn: 'defensive', isCorrect: false },
              { textAr: 'compassionate', textEn: 'compassionate', isCorrect: false },
              { textAr: 'trustworthy', textEn: 'trustworthy', isCorrect: true },
              { textAr: 'resilient', textEn: 'resilient', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l3-compound-adj-values',
        order: 3,
        titleAr: 'الصفات المركبة (Compound Adjectives)، أسماء القيم، والتشديد الصوتي',
        titleEn: 'Compound Adjectives, Value Nouns & Word Stress',
        durationMinutes: 35,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. الصفات المركبة للشخصية (Compound Adjectives)</h4>
  <table>
    <thead>
      <tr><th>الصفة المركبة</th><th>المعنى بالإنجليزية</th><th>المعنى بالعربية</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>absent-minded</strong></td><td>Tending to forget things or not pay attention</td><td>شارد الذهن / كثير النسيان</td></tr>
      <tr><td><strong>forward-looking</strong></td><td>Planning for the future; progressive</td><td>متطلع للمستقبل / تقدمي</td></tr>
      <tr><td><strong>high-spirited</strong></td><td>Lively, energetic, and cheerful</td><td>مفعم بالحيوية / مرح</td></tr>
      <tr><td><strong>highly-strung</strong></td><td>Very nervous and easily upset</td><td>شديد التوتر / سريع الانفعال</td></tr>
      <tr><td><strong>kind-hearted</strong></td><td>Having a kind and sympathetic nature</td><td>طيب القلب</td></tr>
      <tr><td><strong>laid-back</strong></td><td>Relaxed and easygoing</td><td>مسترخٍ / هادئ الأعصاب</td></tr>
      <tr><td><strong>like-minded</strong></td><td>Having similar opinions, ideas, or interests</td><td>متماثل التفكير / متوافق</td></tr>
      <tr><td><strong>narrow-minded</strong></td><td>Not willing to listen to other people's views</td><td>ضيق الأفق / متعصب</td></tr>
      <tr><td><strong>strong-willed</strong></td><td>Determined to do as one wants</td><td>قوي الإرادة / عنيد</td></tr>
      <tr><td><strong>thin-skinned</strong></td><td>Sensitive to criticism or insults</td><td>حساس جداً / سريع التأثر بالانتقاد</td></tr>
      <tr><td><strong>tight-fisted</strong></td><td>Not willing to spend or give much money</td><td>بخيل</td></tr>
    </tbody>
  </table>

  <h4 class="font-bold text-lg text-white">2. أسماء القيم والصفات (Value Nouns &amp; Adjectives)</h4>
  <table>
    <thead>
      <tr><th>الاسم (Noun)</th><th>الصفة (Adjective)</th><th>المعنى</th></tr>
    </thead>
    <tbody>
      <tr><td>Spontaneity</td><td>Spontaneous</td><td>عفوية / تلقائي</td></tr>
      <tr><td>Stability</td><td>Stable</td><td>استقرار / مستقر</td></tr>
      <tr><td>Commitment</td><td>Committed</td><td>التزام / ملتزم</td></tr>
      <tr><td>Tactfulness</td><td>Tactful</td><td>لباقة / لبق</td></tr>
      <tr><td>Frankness</td><td>Frank</td><td>صراحة / صريح</td></tr>
      <tr><td>Assertiveness</td><td>Assertive</td><td>حزم / حازم</td></tr>
      <tr><td>Discretion</td><td>Discreet</td><td>كتمان / كتوم وحذر</td></tr>
      <tr><td>Humility</td><td>Humble</td><td>تواضع / متواضع</td></tr>
      <tr><td>Inclusiveness / Inclusivity</td><td>Inclusive</td><td>شمولية / شامل</td></tr>
      <tr><td>Mercy</td><td>Merciful</td><td>رحمة / رحيم</td></tr>
      <tr><td>Sincerity</td><td>Sincere</td><td>إخلاص وصدق / صادق</td></tr>
    </tbody>
  </table>

  <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
    <h4 class="font-bold text-amber-300 mb-2">3. قاعدة التشديد الصوتي في الصفات المركبة (Word Stress)</h4>
    <ul class="list-disc ps-6 space-y-1">
      <li><strong>القاعدة العامة:</strong> يقع التشديد الصوتي (Stress) عادةً على <strong>الكلمة الثانية</strong> (مثل: <em>quick-witted, absent-minded, thin-skinned</em>).</li>
      <li><strong>الاستثناءات (التشديد على الكلمة الأولى):</strong>
        <br/>1) الصفات المركبة التي <strong>لا تحتوي على شرطة (-)</strong> مثل: <em>streetwise, carefree</em>.
        <br/>2) الصفات المركبة المكونة من <strong>اسم + (Gerund -ing / Past Participle / Adjective)</strong> مثل: <em>thought-provoking, time-saving, mouth-watering, record-breaking, world-famous</em>.
      </li>
    </ul>
  </div>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. Compound Adjectives (Personality)</h4>
  <table>
    <thead>
      <tr><th>Compound Adjective</th><th>Meaning</th><th>Arabic</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>absent-minded</strong></td><td>Tending to forget things</td><td>شارد الذهن</td></tr>
      <tr><td><strong>forward-looking</strong></td><td>Planning for the future</td><td>متطلع للمستقبل</td></tr>
      <tr><td><strong>high-spirited</strong></td><td>Lively and cheerful</td><td>مفعم بالحيوية</td></tr>
      <tr><td><strong>highly-strung</strong></td><td>Very nervous and easily upset</td><td>شديد التوتر</td></tr>
      <tr><td><strong>kind-hearted</strong></td><td>Kind and sympathetic</td><td>طيب القلب</td></tr>
      <tr><td><strong>laid-back</strong></td><td>Relaxed and easygoing</td><td>هادئ الأعصاب</td></tr>
      <tr><td><strong>like-minded</strong></td><td>Having similar ideas/interests</td><td>متماثل التفكير</td></tr>
      <tr><td><strong>narrow-minded</strong></td><td>Intolerant of other views</td><td>ضيق الأفق</td></tr>
      <tr><td><strong>strong-willed</strong></td><td>Determined</td><td>قوي الإرادة</td></tr>
      <tr><td><strong>thin-skinned</strong></td><td>Sensitive to criticism</td><td>حساس جداً</td></tr>
      <tr><td><strong>tight-fisted</strong></td><td>Unwilling to spend money</td><td>بخيل</td></tr>
    </tbody>
  </table>

  <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
    <h4 class="font-bold text-amber-300 mb-2">2. Word Stress in Compound Adjectives</h4>
    <p>Stress is usually on the <strong>second word</strong> (e.g. <em>quick-witted, absent-minded</em>). However, stress falls on the <strong>first word</strong> when the compound has <strong>no hyphen</strong> (e.g. <em>streetwise</em>) or follows <strong>Noun + Gerund / Past Participle / Adjective</strong> (e.g. <em>thought-provoking, time-saving, world-famous</em>).</p>
  </div>
</div>`,
        questions: [
          {
            textAr: 'اختر الصفة المركبة المناسبة: "Every time we eat out, he always tries to avoid paying his share. He’s so ______!"',
            textEn: 'Choose the correct compound adjective: "Every time we eat out, he always tries to avoid paying his share. He’s so ______!"',
            explanationAr: 'tight-fisted تعني بخيل أو غير راغب في إنفاق المال.',
            explanationEn: '"Tight-fisted" means unwilling to spend money.',
            choices: [
              { textAr: 'high-spirited', textEn: 'high-spirited', isCorrect: false },
              { textAr: 'tight-fisted', textEn: 'tight-fisted', isCorrect: true },
              { textAr: 'forward-looking', textEn: 'forward-looking', isCorrect: false },
              { textAr: 'narrow-minded', textEn: 'narrow-minded', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الصفة المركبة المناسبة: "I joined a film club hoping to meet ______ people at school."',
            textEn: 'Choose the correct compound adjective: "I joined a film club hoping to meet ______ people at school."',
            explanationAr: 'like-minded تعني أشخاص متوافقين في التفكير والاهتمامات.',
            explanationEn: '"Like-minded" means having similar interests or opinions.',
            choices: [
              { textAr: 'tight-fisted', textEn: 'tight-fisted', isCorrect: false },
              { textAr: 'absent-minded', textEn: 'absent-minded', isCorrect: false },
              { textAr: 'like-minded', textEn: 'like-minded', isCorrect: true },
              { textAr: 'thin-skinned', textEn: 'thin-skinned', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الصفة المركبة المناسبة: "I’m so ______ I can’t find my glasses even when they’re on top of my head!"',
            textEn: 'Choose the correct compound adjective: "I’m so ______ I can’t find my glasses even when they’re on top of my head!"',
            explanationAr: 'absent-minded تعني شارد الذهن وكثير النسيان.',
            explanationEn: '"Absent-minded" means forgetful and inattentive.',
            choices: [
              { textAr: 'thin-skinned', textEn: 'thin-skinned', isCorrect: false },
              { textAr: 'absent-minded', textEn: 'absent-minded', isCorrect: true },
              { textAr: 'strong-willed', textEn: 'strong-willed', isCorrect: false },
              { textAr: 'high-spirited', textEn: 'high-spirited', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة (اسم أم صفة): "Showing great ______, she kept the sensitive information completely confidential."',
            textEn: 'Choose the correct option: "Showing great ______, she kept the sensitive information completely confidential."',
            explanationAr: 'نحتاج هنا إلى اسم بعد الصفة great: discretion (الكتمان/الحذر).',
            explanationEn: 'A noun is required after "great": "discretion".',
            choices: [
              { textAr: 'discretion', textEn: 'discretion', isCorrect: true },
              { textAr: 'discreet', textEn: 'discreet', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة: "The school prides itself on its ______, ensuring that students from all backgrounds feel welcome."',
            textEn: 'Choose the correct option: "The school prides itself on its ______, ensuring that students from all backgrounds feel welcome."',
            explanationAr: 'بعد ضمير الملكية its نحتاج إلى اسم: inclusiveness.',
            explanationEn: 'A noun is needed after "its": "inclusiveness".',
            choices: [
              { textAr: 'inclusive', textEn: 'inclusive', isCorrect: false },
              { textAr: 'inclusiveness', textEn: 'inclusiveness', isCorrect: true },
            ],
          },
          {
            textAr: 'أين يقع التشديد الصوتي (Stress) في الصفة المركبة "streetwise"؟',
            textEn: 'Which word is stressed in "streetwise"?',
            explanationAr: 'لأنها لا تحتوي على شرطة (-)، يقع التشديد على الكلمة الأولى (1).',
            explanationEn: 'Compound adjectives without a hyphen stress the first word (1).',
            choices: [
              { textAr: 'الكلمة الأولى (1)', textEn: '1 (First word)', isCorrect: true },
              { textAr: 'الكلمة الثانية (2)', textEn: '2 (Second word)', isCorrect: false },
            ],
          },
          {
            textAr: 'أين يقع التشديد الصوتي (Stress) في الصفة المركبة "thought-provoking"؟',
            textEn: 'Which word is stressed in "thought-provoking"?',
            explanationAr: 'لأنها مكونة من اسم (thought) + صيغة -ing (provoking)، يقع التشديد على الكلمة الأولى (1).',
            explanationEn: 'Noun + -ing compounds stress the first word (1).',
            choices: [
              { textAr: 'الكلمة الأولى (1)', textEn: '1 (First word)', isCorrect: true },
              { textAr: 'الكلمة الثانية (2)', textEn: '2 (Second word)', isCorrect: false },
            ],
          },
          {
            textAr: 'أين يقع التشديد الصوتي (Stress) في الصفة المركبة "quick-witted"؟',
            textEn: 'Which word is stressed in "quick-witted"?',
            explanationAr: 'تتبع القاعدة العامة (تحتوي على شرطة وليست Noun + -ing/adj)، لذا يقع التشديد على الكلمة الثانية (2).',
            explanationEn: 'Standard hyphenated compound adjectives stress the second word (2).',
            choices: [
              { textAr: 'الكلمة الأولى (1)', textEn: '1 (First word)', isCorrect: false },
              { textAr: 'الكلمة الثانية (2)', textEn: '2 (Second word)', isCorrect: true },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l4-idioms-definitions',
        order: 4,
        titleAr: 'المصطلحات الشخصية (Personality Idioms) والمفردات مع التعريفات',
        titleEn: 'Personality Idioms & Words with Definitions',
        durationMinutes: 25,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. مصطلحات متعلقة بالشخصية (Idioms related to Personality)</h4>
  <table>
    <thead>
      <tr><th>المصطلح</th><th>المعنى بالإنجليزية</th><th>المعنى بالعربية</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>a cold fish</strong></td><td>A person who doesn't show their feelings</td><td>شخص بارد المشاعر</td></tr>
      <tr><td><strong>a dark horse</strong></td><td>A person who keeps their abilities secret</td><td>شخص يخفي قدراته (وقد يفاجئ الآخرين)</td></tr>
      <tr><td><strong>a go-getter</strong></td><td>A person who is determined to be successful</td><td>شخص طموح ومجتهد</td></tr>
      <tr><td><strong>a mover and shaker</strong></td><td>A person with a lot of power and influence</td><td>شخص مؤثر وفعّال (يمتلك سُلطة)</td></tr>
      <tr><td><strong>a smart alec</strong></td><td>A person who tries to look clever in an annoying way</td><td>شخص متباهٍ بذكائه بشكل مزعج</td></tr>
      <tr><td><strong>a smart cookie</strong></td><td>A clever person</td><td>شخص ذكي وفطن</td></tr>
      <tr><td><strong>a soft touch</strong></td><td>A person you can easily deceive or persuade</td><td>شخص سهل الخداع أو الإقناع</td></tr>
      <tr><td><strong>a social butterfly</strong></td><td>Someone who likes to attend social events</td><td>شخص اجتماعي يحب المناسبات</td></tr>
      <tr><td><strong>keep yourself to yourself</strong></td><td>To avoid meeting people socially</td><td>شخص انطوائي / يتجنب الاختلاط</td></tr>
    </tbody>
  </table>

  <h4 class="font-bold text-lg text-white">2. المفردات مع التعريفات (Words with Definitions)</h4>
  <table>
    <thead>
      <tr><th>الكلمة</th><th>التعريف</th><th>المعنى بالعربية</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>destiny</strong></td><td>What will happen in the future</td><td>القدر / المصير</td></tr>
      <tr><td><strong>disposition</strong></td><td>Character or personality</td><td>السجيّة / الطبع</td></tr>
      <tr><td><strong>hereditary</strong></td><td>Passed from parent to child</td><td>وراثي</td></tr>
      <tr><td><strong>imply</strong></td><td>To suggest something indirectly</td><td>يوحي / يلمّح</td></tr>
      <tr><td><strong>moulded</strong></td><td>Changed or influenced</td><td>مُكوّن / مُتأثر / مُعدّل</td></tr>
      <tr><td><strong>vulnerability</strong></td><td>The quality of being easily hurt</td><td>ضعف / هشاشة / قابلية للتأثر</td></tr>
      <tr><td><strong>nurture</strong></td><td>Helping something or somebody to develop</td><td>التربية / الرعاية</td></tr>
      <tr><td><strong>offspring</strong></td><td>Children</td><td>الأبناء</td></tr>
    </tbody>
  </table>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. Idioms related to Personality</h4>
  <table>
    <thead>
      <tr><th>Idiom</th><th>Meaning</th><th>Arabic</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>a cold fish</strong></td><td>Doesn't show feelings</td><td>شخص بارد المشاعر</td></tr>
      <tr><td><strong>a dark horse</strong></td><td>Keeps abilities secret</td><td>شخص يخفي قدراته</td></tr>
      <tr><td><strong>a go-getter</strong></td><td>Determined to succeed</td><td>شخص طموح ومجتهد</td></tr>
      <tr><td><strong>a mover and shaker</strong></td><td>Has power and influence</td><td>شخص مؤثر وفعال</td></tr>
      <tr><td><strong>a smart alec</strong></td><td>Tries to look clever annoyingly</td><td>متباهٍ بذكائه بشكل مزعج</td></tr>
      <tr><td><strong>a smart cookie</strong></td><td>A clever person</td><td>شخص ذكي وفطن</td></tr>
      <tr><td><strong>a soft touch</strong></td><td>Easily persuaded/deceived</td><td>سهل الإقناع أو الخداع</td></tr>
      <tr><td><strong>a social butterfly</strong></td><td>Likes social events</td><td>شخص اجتماعي</td></tr>
      <tr><td><strong>keep yourself to yourself</strong></td><td>Avoids socialising</td><td>انطوائي</td></tr>
    </tbody>
  </table>

  <h4 class="font-bold text-lg text-white">2. Key Vocabulary</h4>
  <p><strong>destiny</strong> (القدر), <strong>disposition</strong> (الطبع), <strong>hereditary</strong> (وراثي), <strong>imply</strong> (يلمّح), <strong>moulded</strong> (مُشكّل/متأثر), <strong>vulnerability</strong> (نقطة ضعف), <strong>nurture</strong> (التربية), <strong>offspring</strong> (الأبناء).</p>
</div>`,
        questions: [
          {
            textAr: 'اختر الكلمة الصحيحة: "Muneer studies hard and always has a quiet ______ in class."',
            textEn: 'Choose the correct word: "Muneer studies hard and always has a quiet ______ in class."',
            explanationAr: 'disposition تعني الطبع أو السجيّة الهادئة.',
            explanationEn: '"Disposition" means character or personality.',
            choices: [
              { textAr: 'disposition', textEn: 'disposition', isCorrect: true },
              { textAr: 'destiny', textEn: 'destiny', isCorrect: false },
              { textAr: 'offspring', textEn: 'offspring', isCorrect: false },
              { textAr: 'vulnerability', textEn: 'vulnerability', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة: "My brother, his wife, and their ______ are all coming over for dinner this evening."',
            textEn: 'Choose the correct word: "My brother, his wife, and their ______ are all coming over for dinner this evening."',
            explanationAr: 'offspring تعني الأبناء أو الذرية.',
            explanationEn: '"Offspring" means children.',
            choices: [
              { textAr: 'hereditary', textEn: 'hereditary', isCorrect: false },
              { textAr: 'offspring', textEn: 'offspring', isCorrect: true },
              { textAr: 'nurture', textEn: 'nurture', isCorrect: false },
              { textAr: 'disposition', textEn: 'disposition', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة: "Some people think that kindness is a ______, but I see it as a strength."',
            textEn: 'Choose the correct word: "Some people think that kindness is a ______, but I see it as a strength."',
            explanationAr: 'vulnerability تعني نقطة ضعف أو قابلية للتأثر.',
            explanationEn: '"Vulnerability" means the quality of being easily hurt (weakness).',
            choices: [
              { textAr: 'moulded', textEn: 'moulded', isCorrect: false },
              { textAr: 'hereditary', textEn: 'hereditary', isCorrect: false },
              { textAr: 'vulnerability', textEn: 'vulnerability', isCorrect: true },
              { textAr: 'disposition', textEn: 'disposition', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة: "My family, community, and beliefs have very much ______ the person I am today."',
            textEn: 'Choose the correct word: "My family, community, and beliefs have very much ______ the person I am today."',
            explanationAr: 'moulded تعني شكّلت وأثّرت في تكوين الشخصية.',
            explanationEn: '"Moulded" means shaped or influenced.',
            choices: [
              { textAr: 'moulded', textEn: 'moulded', isCorrect: true },
              { textAr: 'nurtured', textEn: 'nurtured', isCorrect: false },
              { textAr: 'implied', textEn: 'implied', isCorrect: false },
              { textAr: 'inherited', textEn: 'inherited', isCorrect: false },
            ],
          },
          {
            textAr: 'اختر الكلمة الصحيحة: "Suha’s intelligence is ______; she gets it from her parents who are both teachers."',
            textEn: 'Choose the correct word: "Suha’s intelligence is ______; she gets it from her parents who are both teachers."',
            explanationAr: 'hereditary تعني وراثي (ينتقل من الوالدين للأبناء).',
            explanationEn: '"Hereditary" means passed from parent to child.',
            choices: [
              { textAr: 'moulded', textEn: 'moulded', isCorrect: false },
              { textAr: 'hereditary', textEn: 'hereditary', isCorrect: true },
              { textAr: 'disposition', textEn: 'disposition', isCorrect: false },
              { textAr: 'vulnerable', textEn: 'vulnerable', isCorrect: false },
            ],
          },
          {
            textAr: 'ما معنى المصطلح "a dark horse"؟',
            textEn: 'What does the idiom "a dark horse" mean?',
            explanationAr: 'يعني شخصاً يخفي قدراته ومهاراته وقد يفاجئ الآخرين بها.',
            explanationEn: 'A person who keeps their abilities secret.',
            choices: [
              { textAr: 'شخص بارد المشاعر', textEn: 'A person who hides feelings', isCorrect: false },
              { textAr: 'شخص يخفي قدراته ويفاجئ الآخرين', textEn: 'A person who keeps their abilities secret', isCorrect: true },
              { textAr: 'شخص سهل الإقناع', textEn: 'An easily persuaded person', isCorrect: false },
              { textAr: 'شخص انطوائي', textEn: 'Someone who avoids people', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l5-first-impressions',
        order: 5,
        titleAr: 'القراءة 2: الانطباع الأول (First Impressions - كتاب التمارين)',
        titleEn: 'Reading 2: First Impressions (Workbook)',
        durationMinutes: 25,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <div class="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
    <h4 class="font-bold text-cyan-300 mb-2">ملخص النص الثاني: الانطباعات الأولى (First Impressions)</h4>
    <p>يركز النص على أهمية الإشارات اللفظية وغير اللفظية في حياتنا الشخصية والمهنية وكيفية تكوين الانطباع الأول.</p>
  </div>

  <ul class="list-disc ps-6 space-y-2">
    <li><strong>الفقرة (A) — لغة الجسد والإشارات الإيجابية:</strong> الابتسامة والتواصل البصري يُنظر إليهما بشكل إيجابي، بينما قد يبدو تقاطع الذراعين (<em>crossed arms</em>) كإشارة انغلاق أو عدائية دون وعي الشخص. ولتحسين المزاج عند التوتر يمكن التفكير بشيء مضحك يرسم ابتسامة طبيعية.</li>
    <li><strong>الفقرة (B) — الانطوائيون والبدء بالمحادثة:</strong> لا يقتصر الانطباع الأول على المظهر الخارجي، بل يستمر عند بدء الحديث. يمكن للشخص الانطوائي استخدام إشارات بصرية أو شفهية (مثل التعليق على قميص لفرقة موسيقية أو لهجة مثيرة للاهتمام) لفتح الحديث مع الأشخاص الاجتماعيين.</li>
    <li><strong>الفقرة (C) — مقابلات العمل والحديث الودي الأولي:</strong> تبدأ العديد من مقابلات العمل بأسئلة تمهيدية تهدف لتهدئة أعصاب المتقدم. وأظهرت دراسة على مجموعتين من المراقبين أن المجموعة التي شاهدت المقابلة كاملة (بما فيها الدردشة الأولية) تأثرت بشدة بالانطباع الأول؛ ما يعني أن مرشحاً موهوباً قد يُرفض إذا وجد صعوبة في الحديث الاجتماعي التمهيدي.</li>
  </ul>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <div class="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
    <h4 class="font-bold text-cyan-300 mb-2">Text Summary: First Impressions</h4>
    <p>This reading examines how verbal and non-verbal signals shape personal and professional impressions.</p>
  </div>
  <ul class="list-disc ps-6 space-y-2">
    <li><strong>Paragraph A (Signals &amp; Body Language):</strong> Smiling and eye contact are viewed positively, while crossed arms can unintentionally seem closed or hostile. Thinking of something amusing helps create a natural smile.</li>
    <li><strong>Paragraph B (Starting Conversations):</strong> Judgments continue once we start speaking. Introverts can use visual or oral clues (such as a band T-shirt or an interesting accent) to spark conversation.</li>
    <li><strong>Paragraph C (Job Interviews):</strong> Many interviews begin with informal introductory questions to settle nerves. Studies show that impressions formed during initial small talk strongly influence final evaluations.</li>
  </ul>
</div>`,
        questions: [
          {
            textAr: 'وفقاً للفقرة A، لماذا من المهم أن نكون واعين بالإشارات التي نرسلها؟',
            textEn: 'According to paragraph A, why is it important to be aware of the signals we send out?',
            explanationAr: 'لأن الانطباعات الأولى مهمة جداً في السياقات الشخصية والمهنية.',
            explanationEn: 'Because first impressions matter in both personal and professional contexts.',
            choices: [
              { textAr: 'لأن الانطباعات الأولى مهمة في الحياة الشخصية والمهنية', textEn: 'Because first impressions matter in both personal and professional contexts', isCorrect: true },
              { textAr: 'لأن الناس يحكمون دائماً من الملابس فقط', textEn: 'Because people always judge others based on what they wear', isCorrect: false },
              { textAr: 'لتجنب حضور المناسبات الرسمية', textEn: 'Because it helps us avoid formal events', isCorrect: false },
              { textAr: 'لأن تقاطع الذراعين هو الإشارة الوحيدة', textEn: 'Because crossed arms are the only sign', isCorrect: false },
            ],
          },
          {
            textAr: 'لماذا يستخدم معظم الناس الابتسامة والتواصل البصري بشكل استراتيجي؟',
            textEn: 'How do most people strategically use a smile and eye contact?',
            explanationAr: 'لأن هذه الإشارات يُنظر إليها بشكل إيجابي عموماً.',
            explanationEn: 'Because they know these signals are generally perceived positively.',
            choices: [
              { textAr: 'لإخفاء مشاعر الحزن', textEn: 'To hide true feelings of sadness', isCorrect: false },
              { textAr: 'لأنهم يعرفون أنها تُفهم بشكل إيجابي عموماً', textEn: 'Because they know these signals are generally perceived positively', isCorrect: true },
              { textAr: 'لتشتيت الانتباه عن الذراعين', textEn: 'To distract people from crossed arms', isCorrect: false },
              { textAr: 'لإثبات الخجل', textEn: 'To prove they are shy', isCorrect: false },
            ],
          },
          {
            textAr: 'ما التقنية المقترحة في الفقرة A للشخص الودود إذا كان هناك ما يشغل باله؟',
            textEn: 'What technique can an amiable person use if something is on their mind affecting their mood?',
            explanationAr: 'التفكير بشيء مضحك يضع ابتسامة طبيعية على الوجه عند دخول الغرفة.',
            explanationEn: 'Think of something amusing to naturally put a smile on their face.',
            choices: [
              { textAr: 'مغادرة الغرفة فوراً', textEn: 'Leave the room immediately', isCorrect: false },
              { textAr: 'التحدث عن مخاوفه بصراحة', textEn: 'Express worries openly', isCorrect: false },
              { textAr: 'التفكير بشيء مضحك يرسم ابتسامة طبيعية', textEn: 'Think of something amusing to naturally put a smile on their face', isCorrect: true },
              { textAr: 'عقد الذراعين للحماية', textEn: 'Cross their arms for protection', isCorrect: false },
            ],
          },
          {
            textAr: 'ما الذي يُقترح في الفقرة B لمساعدة الانطوائيين على بدء محادثة؟',
            textEn: 'Which of the following is suggested in paragraph B to help introverted people start a conversation?',
            explanationAr: 'استخدام إشارات بصرية أو شفهية مثل قميص لفرقة موسيقية أو لهجة مثيرة للاهتمام.',
            explanationEn: 'Using visual or oral clues like a band T-shirt or an interesting accent.',
            choices: [
              { textAr: 'التحدث في السياسة العميقة فقط', textEn: 'Talking exclusively about deep politics', isCorrect: false },
              { textAr: 'استخدام إشارات بصرية أو شفهية مثل قميص فرقة أو لهجة مميزة', textEn: 'Using visual or oral clues like a band T-shirt or an interesting accent', isCorrect: true },
              { textAr: 'مقاطعة الاجتماعيين أثناء حديثهم', textEn: 'Interrupting chatty extroverts', isCorrect: false },
              { textAr: 'تجنب الحديث تماماً', textEn: 'Avoiding speaking altogether', isCorrect: false },
            ],
          },
          {
            textAr: 'ما النتيجة غير المتوقعة التي تخلص إليها الفقرة C حول مقابلات العمل؟',
            textEn: 'What unexpected conclusion does paragraph C draw about job interviews?',
            explanationAr: 'قد يُرفض مرشح موهوب لمجرد أنه يجد صعوبة في الدردشة الاجتماعية التمهيدية.',
            explanationEn: 'A talented candidate might be rejected simply because they struggle with social chit-chat.',
            choices: [
              { textAr: 'المهارات التقنية غير مفيدة إطلاقاً', textEn: 'Technical skills are completely useless', isCorrect: false },
              { textAr: 'الحديث الأولي لا يؤثر في القرار النهائي', textEn: 'Initial small talk has no real impact', isCorrect: false },
              { textAr: 'قد يُرفض مرشح موهوب بسبب صعوبة الدردشة الاجتماعية', textEn: 'A talented candidate might be rejected simply because they struggle with social chit-chat', isCorrect: true },
              { textAr: 'المحاورون يتجاهلون الانطباع الأول دائماً', textEn: 'Interviewers always ignore first impressions', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hn12-u1-grammar-writing',
    order: 2,
    titleAr: 'الوحدة الأولى: القواعد (الأزمنة) والكتابة',
    titleEn: 'Unit 1: Grammar (Tenses) & Writing',
    lessons: [
      {
        id: 'hn12-u1-l6-continuous-tenses',
        order: 1,
        titleAr: 'أزمنة الاستمرار (Present, Past & Future Continuous)',
        titleEn: 'Continuous Tenses (Present, Past & Future)',
        durationMinutes: 40,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. المضارع المستمر (Present Continuous)</h4>
  <p><strong>التعريف:</strong> يصف فعلاً ما زال مستمراً في لحظة الكلام أو حول الوقت الحاضر ولم ينتهِ بعد.</p>
  <p><strong>الوظائف (Functions):</strong></p>
  <ul class="list-disc ps-6 space-y-1">
    <li>أفعال قيد التنفيذ وقت التحدث: <em>He is talking on his mobile.</em></li>
    <li>أفعال مؤقتة تحدث في الفترة الحالية: <em>He’s thinking of getting a new phone.</em></li>
    <li>التغيرات والتطورات التدريجية: <em>The news is spreading quickly.</em></li>
    <li>مع <strong>always</strong> للتعبير عن أمر غير متوقع أو استياء/انزعاج: <em>She’s always disturbing me when I’m on the phone!</em></li>
  </ul>
  <p><strong>التركيب:</strong> <code>Subject + am / is / are + V-ing</code> | <strong>الدلالات:</strong> <em>now, today, at the moment, right now, nowadays, at present, currently, these days</em>.</p>

  <h4 class="font-bold text-lg text-cyan-300">2. الماضي المستمر (Past Continuous)</h4>
  <p><strong>التعريف:</strong> يصف حدثاً كان مستمراً في وقت محدد في الماضي، أو حدثاً طويلاً قاطعه حدث أقصر (ماضي بسيط).</p>
  <p><strong>التركيب:</strong> <code>Subject + was / were + V-ing</code> | <strong>الدلالات:</strong> <em>when, while, as, all + past time (last night, morning yesterday), this time last year</em>.</p>

  <h4 class="font-bold text-lg text-cyan-300">3. المستقبل المستمر (Future Continuous)</h4>
  <p><strong>التعريف:</strong> يصف حدثاً سيكون قيد التنفيذ ومستمراً في وقت محدد في المستقبل.</p>
  <p><strong>الوظائف:</strong> التنبؤ بحدث مستمر في وقت مستقبلي، الحديث عن أمر متوقع حدوثه، والسؤال بأدب عن خطط شخص ما (<em>Will you be coming...?</em>).</p>
  <p><strong>التركيب:</strong> <code>Subject + will be + V-ing</code> | <strong>الدلالات:</strong> <em>by this time next year, in ten years, at this time tomorrow, between 8 and 12, from 5 to 10</em>.</p>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. Present Continuous (am/is/are + V-ing)</h4>
  <ul class="list-disc ps-6 space-y-1">
    <li>Actions in progress at the time of speaking.</li>
    <li>Temporary actions around now.</li>
    <li>Changes and gradual developments.</li>
    <li>With <strong>always</strong> for unexpected or annoying repeated habits.</li>
  </ul>
  <p><strong>Keywords:</strong> now, at the moment, right now, nowadays, currently, these days.</p>

  <h4 class="font-bold text-lg text-cyan-300">2. Past Continuous (was/were + V-ing)</h4>
  <p>Used for actions in progress at a specific past time, two parallel past actions, or longer actions interrupted by a shorter past simple action (<em>when, while, as</em>).</p>

  <h4 class="font-bold text-lg text-cyan-300">3. Future Continuous (will be + V-ing)</h4>
  <p>Used to predict actions in progress at a future point, talk about expected events, or ask politely about someone's plans.</p>
</div>`,
        questions: [
          {
            textAr: 'ما الوظيفة التي تمثلها الجملة: "Ali is having a shower right now."؟',
            textEn: 'What function does this sentence represent? "Ali is having a shower right now."',
            explanationAr: 'فعل قيد التنفيذ في لحظة الكلام بسبب وجود right now.',
            explanationEn: 'An action in progress at the time of speaking.',
            choices: [
              { textAr: 'فعل مؤقت حول الوقت الحالي', textEn: 'A temporary action around now', isCorrect: false },
              { textAr: 'فعل قيد التنفيذ وقت التحدث', textEn: 'An action in progress at the time of speaking', isCorrect: true },
              { textAr: 'تغير تدريجي', textEn: 'A gradual change', isCorrect: false },
              { textAr: 'عادة مزعجة', textEn: 'An annoying habit', isCorrect: false },
            ],
          },
          {
            textAr: 'ما الوظيفة التي تمثلها الجملة: "I’m playing a lot of football these days."؟',
            textEn: 'What function does this sentence represent? "I’m playing a lot of football these days."',
            explanationAr: 'وجود these days يدل على فعل مؤقت في الفترة الحالية.',
            explanationEn: '"These days" indicates a temporary action in progress around now.',
            choices: [
              { textAr: 'فعل يحدث في هذه الثانية بالضبط', textEn: 'An action happening this exact second', isCorrect: false },
              { textAr: 'حالة دائمة أو روتين ثابت', textEn: 'A permanent state or routine', isCorrect: false },
              { textAr: 'فعل مؤقت مستمر حول الوقت الحاضر', textEn: 'A temporary action in progress around now', isCorrect: true },
              { textAr: 'حدث يسبب الانزعاج', textEn: 'An annoying event', isCorrect: false },
            ],
          },
          {
            textAr: 'ما الوظيفة التي تمثلها الجملة: "She’s always disturbing me when I’m on the phone!"؟',
            textEn: 'What function does this sentence represent? "She’s always disturbing me when I’m on the phone!"',
            explanationAr: 'استخدام المضارع المستمر مع always يعبر عن الاستياء أو الانزعاج من تكرار الفعل.',
            explanationEn: 'Present Continuous with "always" expresses annoyance.',
            choices: [
              { textAr: 'عادة يومية منتظمة', textEn: 'A regular daily habit', isCorrect: false },
              { textAr: 'فعل يحدث الآن فقط', textEn: 'An action in progress right now', isCorrect: false },
              { textAr: 'تطور تدريجي', textEn: 'A gradual development', isCorrect: false },
              { textAr: 'أمر غير متوقع أو إظهار الانزعاج', textEn: 'Something unexpected or showing annoyance', isCorrect: true },
            ],
          },
          {
            textAr: 'ما الوظيفة التي تمثلها الجملة: "While I was studying, my phone rang."؟',
            textEn: 'What function does this sentence represent? "While I was studying, my phone rang."',
            explanationAr: 'حدث طويل مستمر في الماضي (was studying) قاطعه حدث ماضٍ أقصر (rang).',
            explanationEn: 'An action in progress interrupted by a shorter past action.',
            choices: [
              { textAr: 'فعل مستمر قاطعه فعل ماضٍ أقصر', textEn: 'An action in progress interrupted by a shorter past action', isCorrect: true },
              { textAr: 'تغيير وتطور', textEn: 'A change or development', isCorrect: false },
              { textAr: 'وضع دائم في الماضي', textEn: 'A permanent situation in the past', isCorrect: false },
              { textAr: 'عادة مزعجة', textEn: 'An annoying habit', isCorrect: false },
            ],
          },
          {
            textAr: 'ما الوظيفة التي تمثلها الجملة: "Will you be heading to the supermarket this afternoon? Could you pick up some milk for me?"؟',
            textEn: 'What function does this sentence represent? "Will you be heading to the supermarket this afternoon? Could you pick up some milk for me?"',
            explanationAr: 'السؤال باستخدام المستقبل المستمر (Will you be + V-ing) يُستخدم للسؤال بأدب عن خطط شخص ما.',
            explanationEn: 'Future Continuous questions ask politely about someone’s plans.',
            choices: [
              { textAr: 'التنبؤ بحدث في نقطة مستقبلية', textEn: 'To predict something in the future', isCorrect: false },
              { textAr: 'الحديث عن أمر متوقع', textEn: 'To talk about something expected', isCorrect: false },
              { textAr: 'السؤال بأدب عن خطط شخص ما', textEn: 'To ask politely about someone’s plans', isCorrect: true },
              { textAr: 'إعلان وعد أو تهديد', textEn: 'To state a promise or threat', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "It ______ as we left the cinema, so I opened my umbrella."',
            textEn: 'Complete the sentence: "It ______ as we left the cinema, so I opened my umbrella."',
            explanationAr: 'حدث كان مستمراً في الماضي عند وقوع حدث آخر (left) -> ماضي مستمر (was raining).',
            explanationEn: 'An action in progress in the past when another event happened -> Past Continuous.',
            choices: [
              { textAr: 'rained', textEn: 'rained', isCorrect: false },
              { textAr: 'had rained', textEn: 'had rained', isCorrect: false },
              { textAr: 'was raining', textEn: 'was raining', isCorrect: true },
              { textAr: 'has rained', textEn: 'has rained', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l7-perfect-simple-tenses',
        order: 2,
        titleAr: 'أزمنة التام البسيط (Present, Past & Future Perfect Simple)',
        titleEn: 'Perfect Simple Tenses (Present, Past & Future)',
        durationMinutes: 40,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. المضارع التام البسيط (Present Perfect Simple: has/have + V3)</h4>
  <ul class="list-disc ps-6 space-y-1">
    <li>أفعال مكتملة في الماضي في وقت غير محدد: <em>I’ve visited many European cities.</em></li>
    <li>أفعال حديثة لها أثر أو نتيجة في الحاضر: <em>We’ve recently discovered a new restaurant.</em></li>
    <li>حالات بدأت في الماضي وما زالت مستمرة حتى الآن (خصوصاً مع أفعال الحالة مثل <em>be, have, know</em>).</li>
    <li><strong>ملاحظة:</strong> لا نستخدم وقتاً محدداً في الماضي مع المضارع التام. وإذا كان قبل <code>because</code> مضارع بسيط نستخدم بعدها المضارع التام.</li>
    <li><strong>الدلالات:</strong> <em>ever, never, already, just, yet, so far, until now, up to now, for, since, recently</em>.</li>
  </ul>

  <h4 class="font-bold text-lg text-cyan-300">2. الماضي التام (Past Perfect: had + V3)</h4>
  <p>يُستخدم لإظهار حدث في الماضي كان قد اكتمل قبل حدث ماضٍ ثانٍ أو قبل زمن معين في الماضي.</p>
  <div class="p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-sm">
    <strong>قاعدة ذهبية (before / after / because):</strong>
    <br/>1) قبل <strong>before</strong> نستخدم الماضي التام (had + V3)، وبعدها الماضي البسيط (V2).
    <br/>2) بعد <strong>after</strong> نستخدم الماضي التام، وقبلها الماضي البسيط.
    <br/>3) إذا كان قبل <strong>because</strong> ماضي بسيط نستخدم بعدها الماضي التام.
  </div>

  <h4 class="font-bold text-lg text-cyan-300">3. المستقبل التام البسيط (Future Perfect Simple: will have + V3)</h4>
  <p>يعبر عن فعل سيتم الانتهاء منه بحلول وقت محدد في المستقبل.</p>
  <p><strong>الدلالات:</strong> <em>By + زمن مستقبلي (by next week, by 2030), before, at + time in the future, already/when</em>.</p>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. Present Perfect Simple (has/have + V3)</h4>
  <p>Used for completed past actions at an unspecified time, recent actions with present relevance/result, and states starting in the past continuing to now. Keywords: <em>ever, never, already, just, yet, so far, until now, for, since</em>.</p>

  <h4 class="font-bold text-lg text-cyan-300">2. Past Perfect (had + V3)</h4>
  <p>Shows an action completed before another past action or time. With <strong>before</strong>: Past Perfect before it, Past Simple after. With <strong>after</strong>: Past Simple before it, Past Perfect after.</p>

  <h4 class="font-bold text-lg text-cyan-300">3. Future Perfect Simple (will have + V3)</h4>
  <p>Expresses an action that will be completed before a specific time in the future (e.g., <em>by next week, by the end of this month</em>).</p>
</div>`,
        questions: [
          {
            textAr: 'أكمل الجملة: "When I finish the marathon, I ______ 42 kilometres."',
            textEn: 'Complete the sentence: "When I finish the marathon, I ______ 42 kilometres."',
            explanationAr: 'حدث سيكون مكتملاً بحلول نقطة في المستقبل (when I finish) -> Future Perfect Simple.',
            explanationEn: 'An action that will be completed by a future point -> will have run.',
            choices: [
              { textAr: 'have run', textEn: 'have run', isCorrect: false },
              { textAr: 'will have run', textEn: 'will have run', isCorrect: true },
              { textAr: 'had been running', textEn: 'had been running', isCorrect: false },
              { textAr: 'was running', textEn: 'was running', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "Before I trained for the marathon, I ______ (never) in a race before."',
            textEn: 'Complete the sentence: "Before I trained for the marathon, I ______ (never) in a race before."',
            explanationAr: 'قبل before نستخدم الماضي التام (had + V3) لأنه سبق التدريب في الماضي.',
            explanationEn: 'Action completed before another past action (trained) -> had never run.',
            choices: [
              { textAr: 'have never run', textEn: 'have never run', isCorrect: false },
              { textAr: 'had never run', textEn: 'had never run', isCorrect: true },
              { textAr: 'was never running', textEn: 'was never running', isCorrect: false },
              { textAr: 'will never have run', textEn: 'will never have run', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "I’m a real bookworm. So far this month I ______ six books."',
            textEn: 'Complete the sentence: "I’m a real bookworm. So far this month I ______ six books."',
            explanationAr: 'وجود So far مع التركيز على العدد/النتيجة (six books) -> مضارع تام بسيط (have read).',
            explanationEn: '"So far" with a completed quantity ("six books") uses Present Perfect Simple.',
            choices: [
              { textAr: 'have read', textEn: 'have read', isCorrect: true },
              { textAr: 'had read', textEn: 'had read', isCorrect: false },
              { textAr: 'was reading', textEn: 'was reading', isCorrect: false },
              { textAr: 'have been reading', textEn: 'have been reading', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "I ______ most of my book before the end of the train journey."',
            textEn: 'Complete the sentence: "I ______ most of my book before the end of the train journey."',
            explanationAr: 'اكتمال الفعل قبل نهاية حدث مستقبلي (before the end...) -> مستقبل تام بسيط.',
            explanationEn: 'Completed before a future point -> will have read.',
            choices: [
              { textAr: 'will have read', textEn: 'will have read', isCorrect: true },
              { textAr: 'have read', textEn: 'have read', isCorrect: false },
              { textAr: 'was reading', textEn: 'was reading', isCorrect: false },
              { textAr: 'had been reading', textEn: 'had been reading', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "I ______ (have) a headache ever since I woke up this morning."',
            textEn: 'Complete the sentence: "I ______ (have) a headache ever since I woke up this morning."',
            explanationAr: 'الفعل have هنا بمعنى يملك/يعاني (فعل حالة stative verb) مع ever since، فنستخدم المضارع التام البسيط (have had).',
            explanationEn: '"Have" (possess/suffer) is a stative verb here, so use Present Perfect Simple: have had.',
            choices: [
              { textAr: 'have had', textEn: 'have had', isCorrect: true },
              { textAr: 'have been having', textEn: 'have been having', isCorrect: false },
              { textAr: 'had had', textEn: 'had had', isCorrect: false },
              { textAr: 'am having', textEn: 'am having', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "I know Amman pretty well, but I ______ to Aqaba before this trip."',
            textEn: 'Complete the sentence: "I know Amman pretty well, but I ______ to Aqaba before this trip."',
            explanationAr: 'حالة لم تحدث قبل نقطة معينة في الماضي/الرحلة -> had not been (hadn’t been).',
            explanationEn: 'Before a past reference point ("before this trip") -> hadn’t been.',
            choices: [
              { textAr: 'hadn’t been', textEn: 'hadn’t been', isCorrect: true },
              { textAr: 'haven’t been', textEn: 'haven’t been', isCorrect: false },
              { textAr: 'wasn’t', textEn: 'wasn’t', isCorrect: false },
              { textAr: 'won’t go', textEn: 'won’t go', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l8-perfect-continuous-tenses',
        order: 3,
        titleAr: 'أزمنة التام المستمر (Present, Past & Future Perfect Continuous)',
        titleEn: 'Perfect Continuous Tenses & Comparisons',
        durationMinutes: 40,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. المضارع التام المستمر (Present Perfect Continuous: has/have + been + V-ing)</h4>
  <p>يُستخدم للتركيز على <strong>استمرارية الفعل ومدته الزمنية</strong> من الماضي وحتى الحاضر، أو على النشاط نفسه وليس النتيجة، أو لإظهار سبب حالة حاضرة.</p>
  <p><strong>الدلالات:</strong> <em>for, since, lately, all day, all night, until now, up to now, how long</em>.</p>

  <h4 class="font-bold text-lg text-cyan-300">2. الماضي التام المستمر (Past Perfect Continuous: had + been + V-ing)</h4>
  <p>يصف فعلاً كان مستمراً لفترة زمنية قبل وقوع حدث ماضٍ آخر، أو لتفسير سبب موقف في الماضي (مثل: <em>Her eyes were red because she had been crying</em>).</p>

  <h4 class="font-bold text-lg text-cyan-300">3. المستقبل التام المستمر (Future Perfect Continuous: will have + been + V-ing)</h4>
  <p>يركز على <strong>المدة الزمنية المستغرقة</strong> لحدث سيكون مستمراً حتى نقطة مستقبلية مرجعية (غالباً مع <code>by + مستقبل</code> و<code>for + مدة زمنية</code>).</p>
  <p><em>مثال: By next Friday, I will have been studying English for five years.</em></p>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-cyan-300">1. Present Perfect Continuous (has/have + been + V-ing)</h4>
  <p>Emphasizes the duration or ongoing activity from past to present, or recent processes with a present result.</p>

  <h4 class="font-bold text-lg text-cyan-300">2. Past Perfect Continuous (had + been + V-ing)</h4>
  <p>Emphasizes the duration of an action continuing up to another past point or explaining the cause of a past situation.</p>

  <h4 class="font-bold text-lg text-cyan-300">3. Future Perfect Continuous (will have + been + V-ing)</h4>
  <p>Focuses on the duration of an action still in progress at a future point (often combining <em>by + future time</em> with <em>for + duration</em>).</p>
</div>`,
        questions: [
          {
            textAr: 'ما معنى الجملة: "I’ve been reading a book about habits."؟',
            textEn: 'What is the meaning of: "I’ve been reading a book about habits."?',
            explanationAr: 'المضارع التام المستمر يدل على أن الفعل لم يكتمل بعد وما زلت أقرأ الكتاب.',
            explanationEn: 'Present Perfect Continuous means the activity is still ongoing (not finished yet).',
            choices: [
              { textAr: 'لقد أنهيت قراءة الكتاب', textEn: 'I’ve finished the book.', isCorrect: false },
              { textAr: 'ما زلت أقرأ الكتاب', textEn: 'I’m still reading the book.', isCorrect: true },
            ],
          },
          {
            textAr: 'أكمل الجملة: "By the time you come and visit, I ______ here for six months."',
            textEn: 'Complete the sentence: "By the time you come and visit, I ______ here for six months."',
            explanationAr: 'وجود By the time (مستقبل) مع for six months (مدة زمنية) -> Future Perfect Continuous.',
            explanationEn: '"By the time..." (future) + "for six months" (duration) -> will have been living.',
            choices: [
              { textAr: 'will have been living', textEn: 'will have been living', isCorrect: true },
              { textAr: 'have lived', textEn: 'have lived', isCorrect: false },
              { textAr: 'was living', textEn: 'was living', isCorrect: false },
              { textAr: 'had lived', textEn: 'had lived', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "It ______ (rain) all day. I’m fed up with it."',
            textEn: 'Complete the sentence: "It ______ (rain) all day. I’m fed up with it."',
            explanationAr: 'وجود all day مع نتيجة/شعور في الحاضر (I’m fed up) -> مضارع تام مستمر.',
            explanationEn: '"All day" + present consequence -> has been raining.',
            choices: [
              { textAr: 'has rained', textEn: 'has rained', isCorrect: false },
              { textAr: 'has been raining', textEn: 'has been raining', isCorrect: true },
              { textAr: 'had rained', textEn: 'had rained', isCorrect: false },
              { textAr: 'was raining', textEn: 'was raining', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "He feels terrible because he ______ (eat) sweets all morning."',
            textEn: 'Complete the sentence: "He feels terrible because he ______ (eat) sweets all morning."',
            explanationAr: 'قبل because مضارع بسيط (feels) وبعدها نشاط مستمر طوال الصباح -> مضارع تام مستمر.',
            explanationEn: 'Present result + ongoing activity "all morning" -> has been eating.',
            choices: [
              { textAr: 'has eaten', textEn: 'has eaten', isCorrect: false },
              { textAr: 'has been eating', textEn: 'has been eating', isCorrect: true },
              { textAr: 'had eaten', textEn: 'had eaten', isCorrect: false },
              { textAr: 'ate', textEn: 'ate', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "Someone ______ (eat) my sandwich – they’ve taken a big bite!"',
            textEn: 'Complete the sentence: "Someone ______ (eat) my sandwich – they’ve taken a big bite!"',
            explanationAr: 'هنا حدث منتهٍ تم بالفعل ونتيجته واضحة (قضمة)، لكنه لم يستمر طوال الوقت -> مضارع تام بسيط (has eaten).',
            explanationEn: 'Focus is on a completed action with visible result -> has eaten.',
            choices: [
              { textAr: 'has eaten', textEn: 'has eaten', isCorrect: true },
              { textAr: 'has been eating', textEn: 'has been eating', isCorrect: false },
              { textAr: 'had eaten', textEn: 'had eaten', isCorrect: false },
              { textAr: 'ate', textEn: 'ate', isCorrect: false },
            ],
          },
          {
            textAr: 'أكمل الجملة: "Next week, I ______ working here for five years."',
            textEn: 'Complete the sentence: "Next week, I ______ working here for five years."',
            explanationAr: 'Next week + working + for five years -> مستقبل تام مستمر (will have been).',
            explanationEn: 'Future time + duration + -ing -> will have been.',
            choices: [
              { textAr: 'will have been', textEn: 'will have been', isCorrect: true },
              { textAr: 'will be', textEn: 'will be', isCorrect: false },
              { textAr: 'have been', textEn: 'have been', isCorrect: false },
              { textAr: 'will have', textEn: 'will have', isCorrect: false },
            ],
          },
        ],
      },
      {
        id: 'hn12-u1-l9-writing-transformations',
        order: 4,
        titleAr: 'الكتابة (Personal Blog) وتحويل الجمل المتقدم (Transformations)',
        titleEn: 'Writing: Personal Blog & Sentence Transformations',
        durationMinutes: 30,
        isFreeTrial: false,
        explanationAr: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. هيكل كتابة المدونة الشخصية (Personal Blog Structure)</h4>
  <ul class="list-disc ps-6 space-y-2">
    <li><strong>المقدمة (Introduction):</strong> جذب انتباه القارئ وتقديم الذكرى (مثل: <em>I was reminded of...</em>).</li>
    <li><strong>الأسلوب السردي والروابط الزمنية (Narrative Style &amp; Time Linkers):</strong> سرد الأحداث بترتيب زمني واضح (مثل: <em>At that time..., During these years...</em>).</li>
    <li><strong>الخاتمة (Conclusion):</strong> توضيح سبب أهمية الذكرى وما تعلمه الكاتب منها (مثل: <em>This experience convinced me that...</em>).</li>
  </ul>

  <h4 class="font-bold text-lg text-white">2. تحويل الجمل المتقدم (Advanced Sentence Transformations)</h4>
  <table>
    <thead>
      <tr><th>الجملة الأصلية</th><th>الكلمة المفتاحية</th><th>التحويل النموذجي (3–6 كلمات)</th></tr>
    </thead>
    <tbody>
      <tr><td>I didn't realise what a bad idea it was.</td><td><strong>FAILED</strong></td><td>I <strong>failed to realise</strong> what a bad idea it was.</td></tr>
      <tr><td>I took him with me everywhere I went.</td><td><strong>MATTER</strong></td><td>No <strong>matter where</strong> I went, I took him with me.</td></tr>
      <tr><td>I had to wait for him.</td><td><strong>CHOICE</strong></td><td>I had <strong>no choice but to</strong> wait for him.</td></tr>
      <tr><td>I was delighted when he agreed to come to the picnic.</td><td><strong>TO</strong></td><td>Much <strong>to my delight</strong>, he agreed to come to the picnic.</td></tr>
      <tr><td>I have no reason not to work today.</td><td><strong>MIGHT</strong></td><td>I <strong>might as well</strong> work today.</td></tr>
      <tr><td>I was really shocked by what you said.</td><td><strong>CAME</strong></td><td>What you said <strong>came as</strong> a real shock to me.</td></tr>
      <tr><td>I had no idea what was happening.</td><td><strong>CLUE</strong></td><td>I <strong>had no clue / didn't have a clue</strong> what was happening.</td></tr>
      <tr><td>I had to watch my little brother carefully.</td><td><strong>EYE</strong></td><td>I had to <strong>keep an eye on</strong> my little brother.</td></tr>
    </tbody>
  </table>
</div>`,
        explanationEn: `
<div class="space-y-6">
  <h4 class="font-bold text-lg text-white">1. Personal Blog Framework</h4>
  <ul class="list-disc ps-6 space-y-1">
    <li><strong>Introduction:</strong> Hook the reader and introduce the memory (<em>I was reminded of...</em>).</li>
    <li><strong>Narrative &amp; Time Linkers:</strong> Sequence events chronologically (<em>At that time..., During these years...</em>).</li>
    <li><strong>Conclusion:</strong> Explain why the memory matters (<em>This experience convinced me that...</em>).</li>
  </ul>
  <h4 class="font-bold text-lg text-white">2. Key-Word Transformations</h4>
  <p>Key patterns: <em>failed to realise, no matter where, had no choice but to, much to my delight, might as well, came as a real shock, didn't have a clue, keep an eye on</em>.</p>
</div>`,
        questions: [
          {
            textAr: 'أعد صياغة الجملة باستخدام الكلمة (FAILED): "I didn’t realise what a bad idea it was." -> "I ______ what a bad idea it was."',
            textEn: 'Transform using FAILED: "I didn’t realise what a bad idea it was." -> "I ______ what a bad idea it was."',
            explanationAr: 'failed to realise تساوي didn’t realise.',
            explanationEn: '"Failed to realise" means "did not realise".',
            choices: [
              { textAr: 'failed to realise', textEn: 'failed to realise', isCorrect: true },
              { textAr: 'failed realising', textEn: 'failed realising', isCorrect: false },
              { textAr: 'had failed realise', textEn: 'had failed realise', isCorrect: false },
            ],
          },
          {
            textAr: 'أعد صياغة الجملة باستخدام (CHOICE): "I had to wait for him." -> "I had ______ wait for him."',
            textEn: 'Transform using CHOICE: "I had to wait for him." -> "I had ______ wait for him."',
            explanationAr: 'have no choice but to + infinitive تعني لم يكن لدي خيار سوى.',
            explanationEn: '"Had no choice but to" means "had to".',
            choices: [
              { textAr: 'no choice but to', textEn: 'no choice but to', isCorrect: true },
              { textAr: 'not choice except', textEn: 'not choice except', isCorrect: false },
              { textAr: 'no choice for', textEn: 'no choice for', isCorrect: false },
            ],
          },
          {
            textAr: 'أعد صياغة الجملة باستخدام (TO): "I was delighted when he agreed..." -> "Much ______, he agreed..."',
            textEn: 'Transform using TO: "I was delighted when he agreed..." -> "Much ______, he agreed..."',
            explanationAr: 'التعبير الصحيح هو Much to my delight.',
            explanationEn: '"Much to my delight" expresses strong happiness at an outcome.',
            choices: [
              { textAr: 'to my delight', textEn: 'to my delight', isCorrect: true },
              { textAr: 'to delighted me', textEn: 'to delighted me', isCorrect: false },
              { textAr: 'for my delight', textEn: 'for my delight', isCorrect: false },
            ],
          },
          {
            textAr: 'أعد صياغة الجملة باستخدام (EYE): "I had to watch my little brother carefully." -> "I had to ______ my little brother."',
            textEn: 'Transform using EYE: "I had to watch my little brother carefully." -> "I had to ______ my little brother."',
            explanationAr: 'keep an eye on تعني يراقب أو ينتبه لشخص بعناية.',
            explanationEn: '"Keep an eye on" means to watch carefully.',
            choices: [
              { textAr: 'keep an eye on', textEn: 'keep an eye on', isCorrect: true },
              { textAr: 'put an eye for', textEn: 'put an eye for', isCorrect: false },
              { textAr: 'have an eye at', textEn: 'have an eye at', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
];

const comprehensiveQuizQuestions: QuestionSeed[] = [
  {
    textAr: 'Which word is closest in meaning to "vital" in "snow is of vital importance"?',
    textEn: 'Which word is closest in meaning to "vital" in "snow is of vital importance"?',
    explanationAr: 'vital تعني بالغ الأهمية (extremely important).',
    explanationEn: '"Vital" means extremely important.',
    choices: [
      { textAr: 'unnecessary', textEn: 'unnecessary', isCorrect: false },
      { textAr: 'freezing', textEn: 'freezing', isCorrect: false },
      { textAr: 'extremely important', textEn: 'extremely important', isCorrect: true },
      { textAr: 'complex', textEn: 'complex', isCorrect: false },
    ],
  },
  {
    textAr: 'Choose the correct expression: "The manager wants to ensure the new strategy is ______ the company’s core values."',
    textEn: 'Choose the correct expression: "The manager wants to ensure the new strategy is ______ the company’s core values."',
    explanationAr: 'in line with تعني متوافق أو متماشٍ مع.',
    explanationEn: '"In line with" means matching or consistent with.',
    choices: [
      { textAr: 'in line with', textEn: 'in line with', isCorrect: true },
      { textAr: 'wild about', textEn: 'wild about', isCorrect: false },
      { textAr: 'not that into', textEn: 'not that into', isCorrect: false },
      { textAr: 'what makes us tick', textEn: 'what makes us tick', isCorrect: false },
    ],
  },
  {
    textAr: 'Choose the correct compound adjective: "Be careful what you say to her. She’s really ______ and can’t take criticism at all."',
    textEn: 'Choose the correct compound adjective: "Be careful what you say to her. She’s really ______ and can’t take criticism at all."',
    explanationAr: 'thin-skinned تعني سريع التأثر بالانتقاد.',
    explanationEn: '"Thin-skinned" means sensitive to criticism.',
    choices: [
      { textAr: 'laid-back', textEn: 'laid-back', isCorrect: false },
      { textAr: 'kind-hearted', textEn: 'kind-hearted', isCorrect: false },
      { textAr: 'thin-skinned', textEn: 'thin-skinned', isCorrect: true },
      { textAr: 'forward-looking', textEn: 'forward-looking', isCorrect: false },
    ],
  },
  {
    textAr: 'Choose the correct word: "The judge decided to show ______ and reduced the sentence for the young offender."',
    textEn: 'Choose the correct word: "The judge decided to show ______ and reduced the sentence for the young offender."',
    explanationAr: 'بعد الفعل show نحتاج إلى اسم: mercy (الرحمة).',
    explanationEn: 'After "show", a noun is needed: "mercy".',
    choices: [
      { textAr: 'merciful', textEn: 'merciful', isCorrect: false },
      { textAr: 'mercy', textEn: 'mercy', isCorrect: true },
    ],
  },
  {
    textAr: 'Where does the stress fall in "world-famous"?',
    textEn: 'Where does the stress fall in "world-famous"?',
    explanationAr: 'تتكون من اسم (world) + صفة (famous)، لذا يقع التشديد على الكلمة الأولى.',
    explanationEn: 'Noun + adjective compound adjectives stress the first word.',
    choices: [
      { textAr: '1 (First word)', textEn: '1 (First word)', isCorrect: true },
      { textAr: '2 (Second word)', textEn: '2 (Second word)', isCorrect: false },
    ],
  },
  {
    textAr: 'Complete: "I ______ for the bus when I tripped and fell flat on my face."',
    textEn: 'Complete: "I ______ for the bus when I tripped and fell flat on my face."',
    explanationAr: 'حدث مستمر في الماضي قاطعه فعل قصير (tripped) -> was running.',
    explanationEn: 'Interrupted past action -> Past Continuous (was running).',
    choices: [
      { textAr: 'have run', textEn: 'have run', isCorrect: false },
      { textAr: 'had run', textEn: 'had run', isCorrect: false },
      { textAr: 'was running', textEn: 'was running', isCorrect: true },
      { textAr: 'will be running', textEn: 'will be running', isCorrect: false },
    ],
  },
  {
    textAr: 'Complete: "One day I realised that I ______ my account more than 50 times that day!"',
    textEn: 'Complete: "One day I realised that I ______ my account more than 50 times that day!"',
    explanationAr: 'فعل تم قبل لحظة الإدراك في الماضي (realised) مع ذكر عدد المرات -> had checked.',
    explanationEn: 'Completed before a past point ("realised") with count -> Past Perfect (had checked).',
    choices: [
      { textAr: 'have checked', textEn: 'have checked', isCorrect: false },
      { textAr: 'had checked', textEn: 'had checked', isCorrect: true },
      { textAr: 'was checking', textEn: 'was checking', isCorrect: false },
      { textAr: 'will have checked', textEn: 'will have checked', isCorrect: false },
    ],
  },
  {
    textAr: 'Complete: "She’s too laid-back about her work – she ______ (chat) on the phone most of the day."',
    textEn: 'Complete: "She’s too laid-back about her work – she ______ (chat) on the phone most of the day."',
    explanationAr: 'مضارع بسيط في السياق + نشاط مستمر معظم اليوم -> مضارع تام مستمر (has been chatting).',
    explanationEn: 'Present context + continuous duration -> has been chatting.',
    choices: [
      { textAr: 'has chatted', textEn: 'has chatted', isCorrect: false },
      { textAr: 'has been chatting', textEn: 'has been chatting', isCorrect: true },
      { textAr: 'had chatted', textEn: 'had chatted', isCorrect: false },
      { textAr: 'was chatting', textEn: 'was chatting', isCorrect: false },
    ],
  },
  {
    textAr: 'Complete: "Don’t call me tonight. I ______ watching the next episode of Fix Up."',
    textEn: 'Complete: "Don’t call me tonight. I ______ watching the next episode of Fix Up."',
    explanationAr: 'حدث سيكون مستمراً في وقت محدد الليلة -> مستقبل مستمر (will be).',
    explanationEn: 'Action in progress at a specific future time -> will be.',
    choices: [
      { textAr: 'will be', textEn: 'will be', isCorrect: true },
      { textAr: 'am going', textEn: 'am going', isCorrect: false },
      { textAr: 'will have', textEn: 'will have', isCorrect: false },
      { textAr: 'might be', textEn: 'might be', isCorrect: false },
    ],
  },
  {
    textAr: 'Complete: "I have no reason not to work today. I ______ work today." (MIGHT)',
    textEn: 'Complete: "I have no reason not to work today. I ______ work today." (MIGHT)',
    explanationAr: 'التعبير الاصطلاحي المناسب هو might as well.',
    explanationEn: '"Might as well" means there is no good reason not to do something.',
    choices: [
      { textAr: 'might as well', textEn: 'might as well', isCorrect: true },
      { textAr: 'might well as', textEn: 'might well as', isCorrect: false },
      { textAr: 'might have to', textEn: 'might have to', isCorrect: false },
    ],
  },
];

async function main() {
  // Find teacher/admin account
  const teacher =
    (await prisma.user.findFirst({ where: { role: 'TEACHER' }, orderBy: { createdAt: 'asc' } })) ||
    (await prisma.user.findFirst({ where: { role: 'ADMIN' }, orderBy: { createdAt: 'asc' } }));

  if (!teacher) {
    throw new Error('No TEACHER or ADMIN user found in database.');
  }

  console.log(`Using teacherId: ${teacher.id} (${teacher.nameAr || teacher.nameEn} - ${teacher.email})`);

  // Upsert the Grade 12 Advanced English Course
  const course = await prisma.course.upsert({
    where: { id: COURSE_ID },
    update: {
      titleAr: 'اللغة الإنجليزية المتقدمة - الصف الثاني عشر (أكاديمي) | High Note 12',
      titleEn: 'Advanced English - Grade 12 (Academic) | High Note 12',
      descriptionAr:
        'كورس متكامل وتفاعلي لمنهاج High Note 12 (الوحدة الأولى: الهوية) يشمل شروحات النصوص، المفردات، التعبيرات الثابتة، الصفات المركبة، القواعد التسعة للأزمنة، الكتابة، واختبارات تفاعلية مع ترجمة فورية بالماوس.',
      descriptionEn:
        'Complete interactive High Note 12 (Unit 1: Identity) course covering reading comprehension, vocabulary, fixed expressions, compound adjectives, all 9 continuous/perfect tenses, writing, and quizzes with instant hover translation.',
      track: TrackType.ACADEMIC,
      semester: 1,
      price: 35.0,
      subjectAr: 'اللغة الإنجليزية المتقدمة',
      subjectEn: 'Advanced English',
      published: true,
      locked: true,
      teacherId: teacher.id,
    },
    create: {
      id: COURSE_ID,
      titleAr: 'اللغة الإنجليزية المتقدمة - الصف الثاني عشر (أكاديمي) | High Note 12',
      titleEn: 'Advanced English - Grade 12 (Academic) | High Note 12',
      descriptionAr:
        'كورس متكامل وتفاعلي لمنهاج High Note 12 (الوحدة الأولى: الهوية) يشمل شروحات النصوص، المفردات، التعبيرات الثابتة، الصفات المركبة، القواعد التسعة للأزمنة، الكتابة، واختبارات تفاعلية مع ترجمة فورية بالماوس.',
      descriptionEn:
        'Complete interactive High Note 12 (Unit 1: Identity) course covering reading comprehension, vocabulary, fixed expressions, compound adjectives, all 9 continuous/perfect tenses, writing, and quizzes with instant hover translation.',
      track: TrackType.ACADEMIC,
      semester: 1,
      price: 35.0,
      subjectAr: 'اللغة الإنجليزية المتقدمة',
      subjectEn: 'Advanced English',
      published: true,
      locked: true,
      teacherId: teacher.id,
    },
  });

  console.log(`✅ Course ready: ${course.id}`);

  // Replace units cleanly for idempotency
  await prisma.unit.deleteMany({ where: { courseId: COURSE_ID } });

  for (const unitSeed of units) {
    await prisma.unit.create({
      data: {
        id: unitSeed.id,
        courseId: COURSE_ID,
        order: unitSeed.order,
        titleAr: unitSeed.titleAr,
        titleEn: unitSeed.titleEn,
        lessons: {
          create: unitSeed.lessons.map((lesson) => ({
            id: lesson.id,
            order: lesson.order,
            titleAr: lesson.titleAr,
            titleEn: lesson.titleEn,
            durationMinutes: lesson.durationMinutes,
            isFreeTrial: lesson.isFreeTrial,
            locked: false,
            explanationAr: lesson.explanationAr,
            explanationEn: lesson.explanationEn,
            questions: {
              create: lesson.questions.map((q) => ({
                textAr: q.textAr,
                textEn: q.textEn,
                explanationAr: q.explanationAr,
                explanationEn: q.explanationEn,
                choices: {
                  create: q.choices.map((c) => ({
                    textAr: c.textAr,
                    textEn: c.textEn,
                    isCorrect: c.isCorrect,
                  })),
                },
              })),
            },
          })),
        },
      },
    });
    console.log(`✅ Seeded unit: ${unitSeed.titleEn} (${unitSeed.lessons.length} lessons)`);
  }

  // Upsert Unit 1 Comprehensive Quiz
  await prisma.quiz.deleteMany({ where: { id: QUIZ_ID } });
  await prisma.quiz.create({
    data: {
      id: QUIZ_ID,
      courseId: COURSE_ID,
      titleAr: 'اختبار الوحدة الأولى الشامل: Identity (High Note 12)',
      titleEn: 'Unit 1 Comprehensive Quiz: Identity (High Note 12)',
      descriptionAr: 'اختبار تفاعلي شامل يغطي القراءة، المفردات، الصفات المركبة، التشديد الصوتي، وأزمنة الوحدة الأولى.',
      descriptionEn: 'Comprehensive interactive quiz covering Unit 1 reading, vocabulary, compound adjectives, word stress, and tenses.',
      cefrLevel: 'B2',
      durationMinutes: 30,
      sections: {
        create: {
          titleAr: 'أسئلة الوحدة الأولى الشاملة',
          titleEn: 'Unit 1 Comprehensive Section',
          order: 1,
          questions: {
            create: comprehensiveQuizQuestions.map((q) => ({
              textAr: q.textAr,
              textEn: q.textEn,
              type: 'MCQ',
              explanationAr: q.explanationAr,
              explanationEn: q.explanationEn,
              choices: {
                create: q.choices.map((c) => ({
                  textAr: c.textAr,
                  textEn: c.textEn,
                  isCorrect: c.isCorrect,
                })),
              },
            })),
          },
        },
      },
    },
  });

  console.log(`✅ Seeded comprehensive quiz: ${QUIZ_ID}`);
  console.log('🎉 Grade 12 Advanced English (High Note 12 - Unit 1) seeding complete!');
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

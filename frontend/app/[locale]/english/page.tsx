import { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Award,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isRtl = locale === 'ar';
  return {
    title: isRtl
      ? 'شرح انجليزي متقدم توجيهي أكاديمي وBTEC | أفضل أستاذ إنجليزي في الأردن'
      : 'Tawjihi Advanced English & BTEC Course | Complete Grammar & Ministry Exams',
    description: isRtl
      ? 'شرح إنجليزي توجيهي أكاديمي وإنجليزي متقدم وBTEC صف 11 و12 مع أفضل أستاذ إنجليزي في الأردن: جميع قواعد اللغة الإنجليزية، ترجمة فورية بالماوس، وبنك أسئلة وزارية.'
      : 'Master Jordan Tawjihi Academic, Advanced English, and BTEC Grade 11 & 12 with complete grammar guides, hover-to-translate, and Ministry past papers.',
    keywords: isRtl
      ? [
          'افضل استاذ انجليزي',
          'احسن استاذ انجليزي',
          'افضل استاذ انجليزي توجيهي',
          'انجليزي متقدم',
          'توجيهي',
          'توجيهي اكاديمي',
          'توجيهي متقدم',
          'انجليزي اكاديمي',
          'شرح انجليزي',
          'شرح انجليزي متقدم',
          'شرح قواعد اللغة الانجليزية توجيهي',
          'أزمنة اللغة الانجليزية',
          'المبني للمجهول Passive Voice',
          'الكلام المنقول Reported Speech',
          'الجمل الشرطية Conditionals',
          'الجمل الموصولة Relative Clauses',
          'جمل التوكيد Cleft Sentences',
          'التمني والندم Wish If only',
          'السببية Causative',
          'أفعال المودال Modals',
          'Jordan High Note',
          'اسئلة وزارية انجليزي توجيهي',
        ]
      : [
          'best Tawjihi English teacher Jordan',
          'Tawjihi Advanced English',
          'Tawjihi Academic English',
          'Jordan High Note grammar',
          'Passive Voice',
          'Reported Speech',
          'Conditionals',
          'Relative Clauses',
          'Cleft Sentences',
          'BTEC English Jordan',
        ],
  };
}

const GRAMMAR_TOPICS = [
  {
    slug: 'tenses',
    titleAr: 'الأزمنة في اللغة الإنجليزية (All Tenses)',
    titleEn: 'All English Tenses',
    keywordsAr: 'المضارع البسيط والمستمر والتام، الماضي التام، والمستقبل التام',
    descAr:
      'شرح مبسط لاستخدامات كل زمن مع الدلائل الزمنية وأسئلة الوزارة المتكررة لطلاب توجيهي أكاديمي وإنجليزي متقدم.',
    descEn: 'Complete breakdown of present, past, and future tenses with Ministry exam triggers.',
  },
  {
    slug: 'passive-voice',
    titleAr: 'المبني للمجهول (Passive & Impersonal Passive)',
    titleEn: 'Passive & Impersonal Passive',
    keywordsAr: 'تحويل الجملة للمبني للمجهول والمبني للمجهول غير الشخصي',
    descAr:
      'خطوات التحويل لجميع الأزمنة وأفعال النقل مثل It is said that / He is believed to في امتحانات التوجيهي.',
    descEn: 'Step-by-step transformation rules for all tenses and impersonal reporting structures.',
  },
  {
    slug: 'reported-speech',
    titleAr: 'الكلام المنقول (Reported Speech)',
    titleEn: 'Reported Speech',
    keywordsAr: 'تحويل الجمل الخبرية والأسئلة والأوامر في الكلام المنقول',
    descAr:
      'تغييرات الضمائر والأزمنة وظروف الزمان والمكان بدقة عالية مع أمثلة وزارية محلولة.',
    descEn: 'Pronoun, tense backshift, and time-expression conversions with solved past items.',
  },
  {
    slug: 'conditionals',
    titleAr: 'الجمل الشرطية (Conditionals 0, 1, 2, 3 & Mixed)',
    titleEn: 'Conditionals & Mixed Conditionals',
    keywordsAr: 'قواعد If الشرطية و Unless و Provided that',
    descAr:
      'التمييز بين الحالات الأربع والجمل المختلطة وإعادة الكتابة باستخدام Unless وAs long as.',
    descEn: 'All four conditional types, mixed conditionals, and unless/provided that rewrites.',
  },
  {
    slug: 'cleft-sentences',
    titleAr: 'جمل التوكيد (Cleft Sentences)',
    titleEn: 'Cleft Sentences',
    keywordsAr: 'التوكيد بـ It is/was و The person who و The thing that',
    descAr:
      'من أكثر قواعد إنجليزي متقدم وBTEC تكراراً في الوزارة؛ شرح سهل لصياغة التوكيد دون أخطاء.',
    descEn: 'High-frequency Tawjihi & BTEC focus structure using It-clefts and Wh-clefts.',
  },
  {
    slug: 'relative-clauses',
    titleAr: 'الجمل الموصولة (Relative Clauses)',
    titleEn: 'Defining & Non-Defining Relative Clauses',
    keywordsAr: 'who, which, whose, where, when والوصل المعرّف وغير المعرّف',
    descAr:
      'متى نستخدم الفواصل، والفرق بين that وwhich، وربط الجمل بضمائر الوصل.',
    descEn: 'Punctuation rules, pronoun choice, and clause combining for academic writing.',
  },
  {
    slug: 'wish-if-only',
    titleAr: 'التمني والندم (Wish / If only)',
    titleEn: 'Wish & If Only',
    keywordsAr: 'التعبير عن الندم في الماضي والتمني في الحاضر',
    descAr:
      'الفرق الدقيق بين الماضي البسيط للتمني الحالي والماضي التام للندم، مع نماذج إعادة كتابة وزارية.',
    descEn: 'Past simple vs. past perfect structures for present wishes and past regrets.',
  },
  {
    slug: 'causative-modals',
    titleAr: 'السببية وأفعال المودال (Causative & Modals)',
    titleEn: 'Causative (Have/Get) & Modals',
    keywordsAr: 'have/get something done، الاستنتاج، والضرورة',
    descAr:
      'شرح قاعدة السببية، وأفعال الاستنتاج must / might / can’t، والفرق بين used to وbe used to.',
    descEn: 'Causative structures, modals of deduction & obligation, and used to / be used to.',
  },
  {
    slug: 'comparatives-linking',
    titleAr: 'المقارنة والتفضيل والربط (Comparatives & Linking)',
    titleEn: 'Comparatives, Superlatives & Linking Words',
    keywordsAr: 'as...as، المقارنة غير المتكافئة، وأدوات الربط في التعبير',
    descAr:
      'إعادة كتابة جمل المقارنة والتفضيل وتوظيف أدوات الربط في كتابة المقال والرسالة.',
    descEn: 'Comparison rewrites and discourse markers for top essay marks.',
  },
];

export default function EnglishSeoPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const isRtl = locale === 'ar';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'ما الذي يميز شرح الإنجليزي المتقدم وتوجيهي أكاديمي على منصة توجيهي هب؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'تقدم المنصة شرحاً كاملاً لقواعد اللغة الإنجليزية وقطع الفهم لمنهاج التوجيهي الأكاديمي وإنجليزي متقدم وBTEC صف 11 و12، مع ميزة الترجمة الفورية لأي كلمة عند تمرير الماوس وبنك أسئلة وزارية تفاعلي.',
        },
      },
      {
        '@type': 'Question',
        name: 'هل تشمل المنصة جميع قواعد اللغة الإنجليزية للتوجيهي وBTEC؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم، تغطي المنصة جميع القواعد مثل الأزمنة، المبني للمجهول، الكلام المنقول، الجمل الشرطية، جمل التوكيد Cleft Sentences، الجمل الموصولة، التمني Wish، السببية، والمودال مع حل أسئلة السنوات السابقة.',
        },
      },
      {
        '@type': 'Question',
        name: 'كيف تساعد ميزة الترجمة بالماوس طلاب التوجيهي في الإنجليزي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'عند حل أي اختبار أو قراءة أي سؤال إنجليزي داخل المنصة، يكفي تمرير الماوس على الكلمة لتظهر ترجمتها بالعربية فوراً دون تشتيت أو الخروج من صفحة السؤال.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Hero */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs sm:text-sm font-bold">
            <Award className="w-4 h-4" />
            <span>
              {isRtl
                ? 'توجيهي أكاديمي • إنجليزي متقدم • BTEC صف 11 و12'
                : 'Tawjihi Academic • Advanced English • BTEC 11 & 12'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight max-w-4xl mx-auto">
            {isRtl
              ? 'أفضل شرح إنجليزي متقدم وتوجيهي أكاديمي مع أفضل أستاذ إنجليزي في الأردن'
              : 'Master Tawjihi Advanced English & BTEC Grammar in Jordan'}
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            {isRtl
              ? 'تعلّم شرح الإنجليزي المتقدم والإنجليزي الأكاديمي ومنهاج BTEC (صف 11 و12) بأسلوب مبسّط يجمع بين شرح جميع قواعد اللغة الإنجليزية، الترجمة الفورية بالماوس أثناء الحل، وأسئلة الوزارة المتنوعة.'
              : 'Complete coverage of Jordan Tawjihi Academic, Advanced English, and BTEC Grades 11 & 12 with instant hover-to-translate and Ministry exam practice.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-amber-600 text-white font-extrabold shadow-lg shadow-brand-500/25 hover:opacity-95 transition"
            >
              <span>{isRtl ? 'ابدأ دراسة الإنجليزي الآن' : 'Start Learning Now'}</span>
              <Arrow className="w-4 h-4" />
            </Link>
            <Link
              href="/grade11-exams"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold transition"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{isRtl ? 'جرّب الامتحانات المجانية' : 'Try Free Exams'}</span>
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold transition"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{isRtl ? 'دوسيات وملخصات الإنجليزي' : 'English Summaries'}</span>
            </Link>
          </div>
        </section>

        {/* Tracks Comparison */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-blue-500/10 text-blue-400 text-xs font-extrabold">
              <GraduationCap className="w-4 h-4" />
              <span>{isRtl ? 'توجيهي أكاديمي وإنجليزي متقدم' : 'Academic & Advanced English'}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              {isRtl ? 'شرح إنجليزي متقدم — الصف الثاني عشر' : 'Grade 12 Advanced English'}
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isRtl
                ? 'تغطية دقيقة لمنهاج الإنجليزي الأكاديمي والإنجليزي المتقدم للتوجيهي: تحليل القطع والمفردات، شرح القواعد من الصفر، مهارات الكتابة الحرة، وحل نماذج الأسئلة الوزارية المعتمدة.'
                : 'Deep coverage of Grade 12 Academic & Advanced English reading, grammar, writing, and Ministry past papers.'}
            </p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-500/10 text-amber-400 text-xs font-extrabold">
              <Sparkles className="w-4 h-4" />
              <span>{isRtl ? 'مسار BTEC المهني (صف 11 و12)' : 'BTEC Vocational (Grades 11 & 12)'}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              {isRtl ? 'شرح إنجليزي BTEC الأردن (Jordan High Note)' : 'BTEC English Jordan (Grades 11 & 12)'}
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isRtl
                ? 'شرح مخصص لطلاب BTEC صف 11 و12 في الأردن يساعدك على رفع علامة المادة المشتركة (30%) عبر ترجمة الكلمات بالماوس، ومراجعة كل القواعد والاختبارات التفاعلية.'
                : 'Tailored English lessons for BTEC Grades 11 & 12 in Jordan with instant hover translation and interactive quizzes.'}
            </p>
            <Link
              href="/english/btec-english-grade-11-12"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 hover:text-amber-300"
            >
              <span>{isRtl ? 'اقرأ دليل إنجليزي BTEC صف 11 و12' : 'Read BTEC English Guide'}</span>
              <Arrow className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Complete Grammar Index */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              {isRtl ? 'دليل شرح جميع قواعد اللغة الإنجليزية للتوجيهي' : 'Complete Tawjihi English Grammar Guide'}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              {isRtl
                ? 'كل القواعد المطلوبة في امتحان التوجيهي الأكاديمي والمتقدم وBTEC مشروحة ومطبّقة بأسئلة وزارية.'
                : 'Every grammar rule tested in Academic, Advanced, and BTEC Tawjihi exams.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GRAMMAR_TOPICS.map((topic, i) => (
              <Link
                key={i}
                href={`/english/${topic.slug}`}
                className="group bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-3 hover:border-brand-500/50 transition-colors block"
              >
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'مشمول مع أمثلة وزارية' : 'Included with Past Papers'}</span>
                </div>
                <h3 className="text-lg font-extrabold text-white group-hover:text-brand-400 transition-colors">
                  {isRtl ? topic.titleAr : topic.titleEn}
                </h3>
                {isRtl && (
                  <p className="text-xs font-semibold text-brand-400">{topic.keywordsAr}</p>
                )}
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isRtl ? topic.descAr : topic.descEn}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-400 pt-1">
                  <span>{isRtl ? 'افتح شرح القاعدة الكامل' : 'Open Full Rule Guide'}</span>
                  <Arrow className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2.5 text-white">
            <HelpCircle className="w-6 h-6 text-brand-400" />
            <h2 className="text-2xl font-extrabold">
              {isRtl ? 'أسئلة شائعة حول كورس الإنجليزي في توجيهي هب' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="space-y-4">
            {faqJsonLd.mainEntity.map((q, idx) => (
              <div key={idx} className="border-b border-slate-800/80 pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-base font-bold text-white mb-1.5">{q.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{q.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

import { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import {
  BookOpen,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { ENGLISH_GRAMMAR_TOPICS, getGrammarTopicBySlug } from '../grammarData';

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ['ar', 'en']) {
    for (const topic of ENGLISH_GRAMMAR_TOPICS) {
      params.push({ locale, slug: topic.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const topic = getGrammarTopicBySlug(slug);
  if (!topic) return { title: 'Not Found' };
  const isRtl = locale === 'ar';

  return {
    title: isRtl ? topic.titleAr : topic.titleEn,
    description: isRtl ? topic.metaDescAr : topic.metaDescEn,
    keywords: isRtl ? topic.keywordsAr : topic.keywordsEn,
    alternates: {
      canonical: `https://tawjihihub.com/${locale}/english/${slug}`,
      languages: {
        ar: `https://tawjihihub.com/ar/english/${slug}`,
        en: `https://tawjihihub.com/en/english/${slug}`,
      },
    },
  };
}

export default function EnglishGrammarDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const topic = getGrammarTopicBySlug(slug);
  if (!topic) notFound();

  const isRtl = locale === 'ar';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const otherTopics = ENGLISH_GRAMMAR_TOPICS.filter((t) => t.slug !== slug).slice(0, 6);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: isRtl ? topic.titleAr : topic.titleEn,
        description: isRtl ? topic.metaDescAr : topic.metaDescEn,
        inLanguage: isRtl ? 'ar-JO' : 'en-US',
        author: {
          '@type': 'Organization',
          name: 'Tawjihi Hub',
          url: 'https://tawjihihub.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Tawjihi Hub',
          logo: {
            '@type': 'ImageObject',
            url: 'https://tawjihihub.com/brand/logo-new.png',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isRtl ? 'الرئيسية' : 'Home',
            item: `https://tawjihihub.com/${locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isRtl ? 'شرح الإنجليزي' : 'English Hub',
            item: `https://tawjihihub.com/${locale}/english`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isRtl ? topic.titleAr : topic.titleEn,
            item: `https://tawjihihub.com/${locale}/english/${slug}`,
          },
        ],
      },
      ...(topic.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: topic.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <div className="max-w-5xl mx-auto space-y-10">
        <Link
          href="/english"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors"
        >
          <BackArrow className="w-4 h-4" />
          <span>{isRtl ? 'العودة إلى دليل الإنجليزي الكامل' : 'Back to Complete English Guide'}</span>
        </Link>

        {/* Header */}
        <header className="space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{topic.badgeAr}</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            {isRtl ? topic.titleAr : topic.titleEn}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {isRtl ? topic.summaryAr : topic.summaryEn}
          </p>
        </header>

        {/* Rules Cards */}
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold text-white">
            {isRtl ? 'القاعدة والأمثلة التطبيقية' : 'Rules & Examples'}
          </h2>
          <div className="space-y-4">
            {topic.rules.map((rule, idx) => (
              <div
                key={idx}
                className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-extrabold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{rule.nameAr}</span>
                </div>
                <div
                  dir="ltr"
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 font-mono text-sm sm:text-base text-amber-300"
                >
                  {rule.formula}
                </div>
                <div className="space-y-1 pt-1">
                  <p dir="ltr" className="text-white font-semibold text-base text-left">
                    {rule.exampleEn}
                  </p>
                  <p className="text-slate-400 text-sm">{rule.exampleAr}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ministry Exam Tips */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xl">
            <Lightbulb className="w-5 h-5" />
            <h2>{isRtl ? 'نصائح ذهبية للامتحان الوزاري' : 'Ministry Exam Tips'}</h2>
          </div>
          <ul className="space-y-2.5 text-slate-300 text-sm sm:text-base">
            {topic.examTipsAr.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-brand-400 font-black">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        {topic.faqs.length > 0 && (
          <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-white font-extrabold text-xl">
              <HelpCircle className="w-5 h-5 text-brand-400" />
              <h2>{isRtl ? 'أسئلة شائعة' : 'FAQ'}</h2>
            </div>
            <div className="space-y-4">
              {topic.faqs.map((faq, i) => (
                <div key={i} className="border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0">
                  <h3 className="text-white font-bold text-base mb-1">{faq.q}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-gradient-to-r from-brand-500/15 to-amber-500/10 border border-brand-500/30 rounded-3xl p-7 text-center space-y-4">
          <h2 className="text-2xl font-black text-white">
            {isRtl
              ? 'جرّب الترجمة بالماوس وحل أسئلة وزارية على هذه القاعدة الآن'
              : 'Practice this rule with hover translation & Ministry questions'}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-500 to-amber-600 text-white font-extrabold"
            >
              <span>{isRtl ? 'إنشاء حساب مجاني' : 'Create Free Account'}</span>
              <Arrow className="w-4 h-4" />
            </Link>
            <Link
              href="/grade11-exams"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-white font-bold"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{isRtl ? 'امتحانات تفاعلية مجانية' : 'Free Interactive Exams'}</span>
            </Link>
          </div>
        </section>

        {/* Related Grammar Links */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-white">
            {isRtl ? 'قواعد ودروس أخرى في التوجيهي وBTEC' : 'More Grammar Guides'}
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {otherTopics.map((other) => (
              <Link
                key={other.slug}
                href={`/english/${other.slug}`}
                className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-brand-500/50 transition-colors text-sm font-bold text-slate-200 hover:text-white"
              >
                {isRtl ? other.titleAr : other.titleEn}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

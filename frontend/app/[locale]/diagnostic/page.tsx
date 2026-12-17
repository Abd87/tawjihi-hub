'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  CheckCircle2,
  Award,
  Share2,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

interface DiagnosticQ {
  id: number;
  skillAr: string;
  skillEn: string;
  question: string;
  choices: string[];
  correctIdx: number;
}

const QUESTIONS: DiagnosticQ[] = [
  {
    id: 1,
    skillAr: 'أزمنة الاستمرار',
    skillEn: 'Continuous Tenses',
    question: 'She ______ always ______ me when I am trying to study!',
    choices: ['is / disturbing', 'has / disturbed', 'was / disturb', 'disturbs / always'],
    correctIdx: 0,
  },
  {
    id: 2,
    skillAr: 'الماضي التام',
    skillEn: 'Past Perfect',
    question: 'Before I trained for the marathon, I ______ never ______ in a race before.',
    choices: ['have / run', 'had / run', 'was / running', 'will / run'],
    correctIdx: 1,
  },
  {
    id: 3,
    skillAr: 'المستقبل التام المستمر',
    skillEn: 'Future Perfect Continuous',
    question: 'By next Friday, I ______ English for five years.',
    choices: ['will study', 'am studying', 'will have been studying', 'have studied'],
    correctIdx: 2,
  },
  {
    id: 4,
    skillAr: 'المضارع التام المستمر',
    skillEn: 'Present Perfect Continuous',
    question: 'He feels terrible because he ______ sweets all morning.',
    choices: ['has been eating', 'had eaten', 'ate', 'eats'],
    correctIdx: 0,
  },
  {
    id: 5,
    skillAr: 'التعبيرات الثابتة',
    skillEn: 'Fixed Expressions',
    question: 'I really get a kick ______ mystery stories.',
    choices: ['into', 'by', 'out of', 'with'],
    correctIdx: 2,
  },
  {
    id: 6,
    skillAr: 'الصفات المركبة',
    skillEn: 'Compound Adjectives',
    question: 'Be careful what you say to her; she is really ______ and sensitive to criticism.',
    choices: ['tight-fisted', 'thin-skinned', 'absent-minded', 'laid-back'],
    correctIdx: 1,
  },
  {
    id: 7,
    skillAr: 'اشتقاق القيم',
    skillEn: 'Word Formation',
    question: 'The school prides itself on its ______, ensuring all students feel welcome.',
    choices: ['inclusive', 'inclusiveness', 'inclusively', 'include'],
    correctIdx: 1,
  },
  {
    id: 8,
    skillAr: 'تحويل الجمل',
    skillEn: 'Sentence Transformation',
    question: 'I had no reason not to work today. -> I ______ work today.',
    choices: ['might as well', 'failed to', 'had no clue', 'came as'],
    correctIdx: 0,
  },
];

export default function DiagnosticQuizPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';

  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (step !== 'quiz') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setStep('result');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [step]);

  const correctCount = QUESTIONS.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIdx ? 1 : 0),
    0
  );
  const pct = Math.round((correctCount / QUESTIONS.length) * 100);
  const levelInfo =
    pct >= 85
      ? { cefr: 'B2+ / C1', titleAr: 'ممتاز — جاهز للعلامة الكاملة!', titleEn: 'Excellent — Top Score Ready!' }
      : pct >= 60
        ? { cefr: 'B1+ / B2', titleAr: 'جيد جداً — ركّز على الأزمنة المركبة', titleEn: 'Very Good — Polish Advanced Tenses' }
        : { cefr: 'A2 / B1', titleAr: 'بداية جيدة — ابدأ بأساسيات الوحدة الأولى', titleEn: 'Good Start — Review Unit 1 Foundations' };

  const handleSelect = (choiceIdx: number) => {
    const q = QUESTIONS[idx];
    setAnswers((prev) => ({ ...prev, [q.id]: choiceIdx }));
    setTimeout(() => {
      if (idx + 1 < QUESTIONS.length) setIdx((i) => i + 1);
      else setStep('result');
    }, 300);
  };

  const shareResult = () => {
    const url = `${window.location.origin}/${locale}/diagnostic`;
    const msg = isRtl
      ? `نتيجتي في اختبار تحديد مستوى إنجليزي التوجيهي على توجيهي هب: ${pct}% (${levelInfo.cefr})! جرّب الاختبار المجاني الآن:\n${url}`
      : `My Tawjihi Hub English Diagnostic Score: ${pct}% (${levelInfo.cefr})! Try the free 3-minute test:\n${url}`;
    if (navigator.share) {
      navigator.share({ title: 'Tawjihi Hub Diagnostic', text: msg, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-28 pb-20 px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-3xl mx-auto">
        {step === 'intro' && (
          <div className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 p-8 sm:p-10 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-4xl font-black">
              {isRtl ? 'اختبار تحديد المستوى المجاني (3 دقائق)' : 'Free 3-Minute English Diagnostic'}
            </h1>
            <p className="text-slate-300 max-w-xl mx-auto leading-relaxed">
              {isRtl
                ? 'اكتشف مستواك الفعلي في منهاج High Note 12 (الأزمنة، التعبيرات الثابتة، الصفات المركبة، وتحويل الجمل) واحصل على بطاقة نتيجة وخطة دراسية فورية.'
                : 'Measure your readiness in High Note 12 grammar, fixed expressions, compound adjectives, and transformations with an instant score card.'}
            </p>
            <button
              onClick={() => {
                setAnswers({});
                setIdx(0);
                setSecondsLeft(180);
                setStep('quiz');
              }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base shadow-lg shadow-cyan-500/25"
            >
              {isRtl ? 'ابدأ الاختبار مجاناً الآن' : 'Start Free Diagnostic'}
            </button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-bold text-cyan-400">
                {isRtl ? `سؤال ${idx + 1} من ${QUESTIONS.length}` : `Question ${idx + 1} of ${QUESTIONS.length}`} · {isRtl ? QUESTIONS[idx].skillAr : QUESTIONS[idx].skillEn}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 font-mono text-xs font-bold text-amber-300">
                <Clock className="w-3.5 h-3.5" />
                {mins}:{secs}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold leading-relaxed" dir="ltr">
              {QUESTIONS[idx].question}
            </h2>

            <div className="space-y-3" dir="ltr">
              {QUESTIONS[idx].choices.map((choice, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => handleSelect(cIdx)}
                  className={`w-full p-4 rounded-xl border text-left font-semibold text-sm transition-all ${
                    answers[QUESTIONS[idx].id] === cIdx
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200'
                      : 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/40 text-slate-200'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-8 space-y-6 shadow-2xl text-center">
            <Award className="w-16 h-16 text-amber-400 mx-auto" />
            <div>
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-black">
                {levelInfo.cefr}
              </span>
              <h2 className="text-4xl font-black mt-3">{pct}%</h2>
              <p className="text-lg font-bold text-amber-300 mt-1">
                {isRtl ? levelInfo.titleAr : levelInfo.titleEn}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {isRtl ? `أجبت بشكل صحيح على ${correctCount} من ${QUESTIONS.length}` : `Answered ${correctCount} out of ${QUESTIONS.length} correctly`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-start">
              {QUESTIONS.map((q) => {
                const ok = answers[q.id] === q.correctIdx;
                return (
                  <div
                    key={q.id}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between ${
                      ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    <span>{isRtl ? q.skillAr : q.skillEn}</span>
                    <span>{ok ? '✓' : '✗'}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={shareResult}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>{copied ? (isRtl ? 'تم نسخ النتيجة!' : 'Result Copied!') : (isRtl ? 'شارك نتيجتك' : 'Share Score Card')}</span>
              </button>
              <Link
                href={`/${locale}/courses/grade12-advanced-english-hn12`}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm flex items-center gap-2"
              >
                <span>{isRtl ? 'ابدأ كورس High Note 12' : 'Start High Note 12 Course'}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
              <button
                onClick={() => setStep('intro')}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isRtl ? 'إعادة' : 'Retry'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

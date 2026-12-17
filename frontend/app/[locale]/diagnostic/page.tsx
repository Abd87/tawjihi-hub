'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Clock,
  Award,
  Share2,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import MathRenderer from '@/components/MathRenderer';

type SkillCategory = 'GRAMMAR' | 'VOCABULARY' | 'COLLOCATIONS' | 'READING';

interface DiagnosticQ {
  id: number;
  category: SkillCategory;
  skillAr: string;
  skillEn: string;
  passage?: string;
  question: string;
  choices: string[];
  correctIdx: number;
  explanationAr: string;
}

const READING_PASSAGE =
  'Modern communication has transformed how students collaborate across borders. While instant messaging allows rapid exchanges, researchers note that non-verbal cues—such as tone of voice and facial expressions—are often lost online. Consequently, successful digital learners cultivate clear writing habits and active listening skills so that their ideas are never misunderstood.';

const QUESTIONS: DiagnosticQ[] = [
  // 1-5: GRAMMAR
  {
    id: 1,
    category: 'GRAMMAR',
    skillAr: 'القواعد',
    skillEn: 'Grammar',
    question: 'She ______ always ______ me when I am trying to focus on my homework!',
    choices: ['is / disturbing', 'has / disturbed', 'was / disturb', 'disturbs / always'],
    correctIdx: 0,
    explanationAr: 'نستخدم المضارع المستمر مع always للتعبير عن الانزعاج من تكرار الفعل.',
  },
  {
    id: 2,
    category: 'GRAMMAR',
    skillAr: 'القواعد',
    skillEn: 'Grammar',
    question: 'Before I joined the championship, I ______ never ______ in an official race before.',
    choices: ['have / run', 'had / run', 'was / running', 'will / run'],
    correctIdx: 1,
    explanationAr: 'حدث وقع واكتمل قبل فعل ماضٍ آخر (joined) -> الماضي التام (had + V3).',
  },
  {
    id: 3,
    category: 'GRAMMAR',
    skillAr: 'القواعد',
    skillEn: 'Grammar',
    question: 'By next Friday, I ______ English at this academy for five years.',
    choices: ['will study', 'am studying', 'will have been studying', 'have studied'],
    correctIdx: 2,
    explanationAr: 'وجود By + مستقبل مع مدة زمنية (for five years) يتطلب المستقبل التام المستمر.',
  },
  {
    id: 4,
    category: 'GRAMMAR',
    skillAr: 'القواعد',
    skillEn: 'Grammar',
    question: 'He feels exhausted because he ______ in the garden all morning.',
    choices: ['has been working', 'had worked', 'worked', 'is working'],
    correctIdx: 0,
    explanationAr: 'نتيجة حاضرة (feels exhausted) لعمل مستمر طوال الصباح -> المضارع التام المستمر.',
  },
  {
    id: 5,
    category: 'GRAMMAR',
    skillAr: 'القواعد',
    skillEn: 'Grammar',
    question: 'I had no choice ______ wait until the rain stopped.',
    choices: ['except', 'but to', 'for', 'than'],
    correctIdx: 1,
    explanationAr: 'التركيب الصحيح لتحويل الجمل هو: have no choice but to + infinitive.',
  },

  // 6-10: VOCABULARY
  {
    id: 6,
    category: 'VOCABULARY',
    skillAr: 'المفردات',
    skillEn: 'Vocabulary',
    question: 'Be careful what you say to Nadia; she is very ______ and gets upset by criticism.',
    choices: ['tight-fisted', 'thin-skinned', 'absent-minded', 'laid-back'],
    correctIdx: 1,
    explanationAr: 'thin-skinned تعني سريع التأثر وحساس تجاه النقد.',
  },
  {
    id: 7,
    category: 'VOCABULARY',
    skillAr: 'المفردات',
    skillEn: 'Vocabulary',
    question: 'The school prides itself on its ______, ensuring every student feels welcome.',
    choices: ['inclusive', 'inclusiveness', 'inclusively', 'include'],
    correctIdx: 1,
    explanationAr: 'بعد ضمير الملكية its نحتاج إلى اسم (inclusiveness).',
  },
  {
    id: 8,
    category: 'VOCABULARY',
    skillAr: 'المفردات',
    skillEn: 'Vocabulary',
    question: 'My grandfather is so ______ that he sometimes forgets where he put his glasses.',
    choices: ['absent-minded', 'forward-looking', 'strong-willed', 'high-spirited'],
    correctIdx: 0,
    explanationAr: 'absent-minded تعني شارد الذهن وكثير النسيان.',
  },
  {
    id: 9,
    category: 'VOCABULARY',
    skillAr: 'المفردات',
    skillEn: 'Vocabulary',
    question: 'Children are often remarkably ______, recovering quickly after difficult experiences.',
    choices: ['defensive', 'underconfident', 'resilient', 'discreet'],
    correctIdx: 2,
    explanationAr: 'resilient تعني مرن وصامد وسريع التعافي.',
  },
  {
    id: 10,
    category: 'VOCABULARY',
    skillAr: 'المفردات',
    skillEn: 'Vocabulary',
    question: 'Showing great ______, she kept the confidential report completely private.',
    choices: ['discreet', 'discretion', 'mercy', 'spontaneity'],
    correctIdx: 1,
    explanationAr: 'discretion (الكتمان/الحذر) هي الاسم المناسب بعد الصفة great.',
  },

  // 11-15: COLLOCATIONS & EXPRESSIONS
  {
    id: 11,
    category: 'COLLOCATIONS',
    skillAr: 'المتلازمات والتعبيرات',
    skillEn: 'Collocations',
    question: 'I really get a kick ______ solving challenging detective puzzles.',
    choices: ['into', 'by', 'out of', 'with'],
    correctIdx: 2,
    explanationAr: 'التعبير الثابت هو get a kick out of بمعنى يستمتع بـ.',
  },
  {
    id: 12,
    category: 'COLLOCATIONS',
    skillAr: 'المتلازمات والتعبيرات',
    skillEn: 'Collocations',
    question: 'Our new study plan must be in line ______ the official ministry curriculum.',
    choices: ['to', 'with', 'by', 'about'],
    correctIdx: 1,
    explanationAr: 'المتلازمة الصحيحة هي in line with بمعنى متوافق مع.',
  },
  {
    id: 13,
    category: 'COLLOCATIONS',
    skillAr: 'المتلازمات والتعبيرات',
    skillEn: 'Collocations',
    question: 'She sets great store ______ punctuality and always arrives five minutes early.',
    choices: ['by', 'out', 'into', 'for'],
    correctIdx: 0,
    explanationAr: 'التعبير الثابت هو set great store by بمعنى يولي أهمية كبيرة لـ.',
  },
  {
    id: 14,
    category: 'COLLOCATIONS',
    skillAr: 'الأفعال المركبة والمتلازمات',
    skillEn: 'Phrasal Verbs & Collocations',
    question: 'Would you ______ a day out in the mountains or a quiet day at home?',
    choices: ['plump for', 'put away', 'break into', 'turn off'],
    correctIdx: 0,
    explanationAr: 'الفعل المركب plump for يعني يختار أو يفضل شيئاً بعد تفكير.',
  },
  {
    id: 15,
    category: 'COLLOCATIONS',
    skillAr: 'الأفعال المركبة والمتلازمات',
    skillEn: 'Phrasal Verbs & Collocations',
    question: 'The cognitive scientist ______ out an experiment comparing Spanish and German speakers.',
    choices: ['carried', 'made', 'did', 'took'],
    correctIdx: 0,
    explanationAr: 'الفعل المركب carry out يعني ينفذ أو يُجري بحثاً أو تجربة.',
  },

  // 16-20: READING COMPREHENSION
  {
    id: 16,
    category: 'READING',
    skillAr: 'القراءة والاستيعاب',
    skillEn: 'Reading',
    passage: READING_PASSAGE,
    question: 'What is the main topic of the passage?',
    choices: [
      'Why students should stop using instant messaging',
      'How digital communication changes collaboration and requires clear skills',
      'The history of classroom textbooks',
      'How to repair computer hardware',
    ],
    correctIdx: 1,
    explanationAr: 'النص يناقش أثر التواصل الرقمي على التعاون وأهمية مهارات الكتابة والاستماع لتجنب سوء الفهم.',
  },
  {
    id: 17,
    category: 'READING',
    skillAr: 'القراءة والاستيعاب',
    skillEn: 'Reading',
    passage: READING_PASSAGE,
    question: 'According to the text, what is often missing in online instant messaging?',
    choices: [
      'Fast internet speed',
      'Non-verbal cues such as tone of voice and facial expressions',
      'Written homework',
      'Access to dictionaries',
    ],
    correctIdx: 1,
    explanationAr: 'يذكر النص صراحة أن الإشارات غير اللفظية مثل نبرة الصوت وتعابير الوجه تُفقد غالباً عبر الإنترنت.',
  },
  {
    id: 18,
    category: 'READING',
    skillAr: 'القراءة والاستيعاب',
    skillEn: 'Reading',
    passage: READING_PASSAGE,
    question: 'The word "cultivate" in the last sentence is closest in meaning to:',
    choices: ['ignore', 'develop', 'forget', 'hide'],
    correctIdx: 1,
    explanationAr: 'cultivate تعني يطوّر أو ينمّي (develop).',
  },
  {
    id: 19,
    category: 'READING',
    skillAr: 'القراءة والاستيعاب',
    skillEn: 'Reading',
    passage: READING_PASSAGE,
    question: 'What does the pronoun "their" in "their ideas are never misunderstood" refer to?',
    choices: [
      'researchers',
      'non-verbal cues',
      'successful digital learners',
      'borders',
    ],
    correctIdx: 2,
    explanationAr: 'الضمير their يعود على المتعلمين الرقميين الناجحين (successful digital learners).',
  },
  {
    id: 20,
    category: 'READING',
    skillAr: 'القراءة والاستيعاب',
    skillEn: 'Reading',
    passage: READING_PASSAGE,
    question: 'Why do digital learners need clear writing and active listening skills?',
    choices: [
      'To avoid being misunderstood when non-verbal cues are absent',
      'To replace all face-to-face meetings permanently',
      'To type faster than researchers',
      'To avoid learning grammar rules',
    ],
    correctIdx: 0,
    explanationAr: 'لضمان عدم إساءة فهم أفكارهم عند غياب الإشارات غير اللفظية.',
  },
];

const CATEGORIES: { key: SkillCategory; labelAr: string; labelEn: string }[] = [
  { key: 'GRAMMAR', labelAr: 'القواعد (Grammar)', labelEn: 'Grammar' },
  { key: 'VOCABULARY', labelAr: 'المفردات (Vocabulary)', labelEn: 'Vocabulary' },
  { key: 'COLLOCATIONS', labelAr: 'الأفعال المركبة والمتلازمات', labelEn: 'Phrasal Verbs & Collocations' },
  { key: 'READING', labelAr: 'القراءة (Reading)', labelEn: 'Reading' },
];

export default function DiagnosticQuizPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';

  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(600); // 10 minutes
  const [copied, setCopied] = useState(false);
  const [showReview, setShowReview] = useState(false);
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
      : pct >= 65
        ? { cefr: 'B1+ / B2', titleAr: 'جيد جداً — ركّز على نقاط الضعف أدناه', titleEn: 'Very Good — Focus on Weak Areas Below' }
        : { cefr: 'A2 / B1', titleAr: 'تحتاج تأسيساً مركّزاً في القواعد والمفردات', titleEn: 'Needs Focused Grammar & Vocab Review' };

  const handleSelect = (choiceIdx: number) => {
    const q = QUESTIONS[idx];
    setAnswers((prev) => ({ ...prev, [q.id]: choiceIdx }));
    setTimeout(() => {
      if (idx + 1 < QUESTIONS.length) setIdx((i) => i + 1);
      else setStep('result');
    }, 280);
  };

  const shareResult = () => {
    const url = `${window.location.origin}/${locale}/diagnostic`;
    const msg = isRtl
      ? `نتيجتي في اختبار تحديد مستوى إنجليزي التوجيهي (20 سؤالاً) على توجيهي هب: ${pct}% (${levelInfo.cefr})! جرّب الاختبار المجاني الآن:\n${url}`
      : `My Tawjihi Hub 20-Question English Placement Score: ${pct}% (${levelInfo.cefr})! Try it free:\n${url}`;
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
  const currentQ = QUESTIONS[idx];

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-28 pb-20 px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-3xl mx-auto">
        {step === 'intro' && (
          <div className="rounded-3xl border border-cyan-500/30 bg-slate-900/80 p-8 sm:p-10 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h1 className="text-2xl sm:text-4xl font-black">
              {isRtl ? 'اختبار تحديد المستوى الشامل (20 سؤالاً)' : 'Comprehensive English Placement Test (20 Questions)'}
            </h1>
            <p className="text-slate-300 max-w-xl mx-auto leading-relaxed">
              {isRtl
                ? 'اختبار مجاني متكامل يقيس مستواك بدقة في 4 مهارات رئيسية: القواعد (Grammar)، المفردات (Vocabulary)، المتلازمات والتعبيرات (Collocations)، والفهم والاستيعاب (Reading) خلال 10 دقائق.'
                : 'A free 10-minute diagnostic measuring 4 core skills: Grammar, Vocabulary, Collocations, and Reading Comprehension.'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold">
              {CATEGORIES.map((c) => (
                <div key={c.key} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-cyan-300">
                  {isRtl ? c.labelAr : c.labelEn}
                  <span className="block text-[10px] text-slate-400 mt-0.5">5 {isRtl ? 'أسئلة' : 'Qs'}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setAnswers({});
                setIdx(0);
                setSecondsLeft(600);
                setShowReview(false);
                setStep('quiz');
              }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base shadow-lg shadow-cyan-500/25"
            >
              {isRtl ? 'ابدأ الاختبار المجاني الآن' : 'Start Free Diagnostic'}
            </button>
          </div>
        )}

        {step === 'quiz' && currentQ && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <span className="text-xs font-bold text-cyan-400">
                {isRtl ? `سؤال ${idx + 1} من ${QUESTIONS.length}` : `Question ${idx + 1} of ${QUESTIONS.length}`} · {isRtl ? currentQ.skillAr : currentQ.skillEn}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 font-mono text-xs font-bold text-amber-300">
                <Clock className="w-3.5 h-3.5" />
                {mins}:{secs}
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 transition-all duration-300"
                style={{ width: `${Math.round(((idx + 1) / QUESTIONS.length) * 100)}%` }}
              />
            </div>

            {currentQ.passage && (
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/25 text-sm text-slate-300 leading-relaxed" dir="ltr">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{isRtl ? 'فقرة القراءة (مرّر الماوس على أي كلمة للترجمة)' : 'Reading Passage (Hover any word to translate)'}</span>
                </div>
                <MathRenderer html={currentQ.passage} dir="ltr" />
              </div>
            )}

            <div className="text-lg sm:text-xl font-bold leading-relaxed" dir="ltr">
              <MathRenderer html={currentQ.question} dir="ltr" />
            </div>

            <div className="space-y-3" dir="ltr">
              {currentQ.choices.map((choice, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => handleSelect(cIdx)}
                  className={`w-full p-4 rounded-xl border text-left font-semibold text-sm transition-all ${
                    answers[currentQ.id] === cIdx
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200'
                      : 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/40 text-slate-200'
                  }`}
                >
                  <MathRenderer html={choice} dir="ltr" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-6 sm:p-8 space-y-6 shadow-2xl text-center">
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
                {isRtl ? `أجبت بشكل صحيح على ${correctCount} من ${QUESTIONS.length} سؤالاً` : `Answered ${correctCount} out of ${QUESTIONS.length} correctly`}
              </p>
            </div>

            {/* 4-Skill Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
              {CATEGORIES.map((cat) => {
                const catQs = QUESTIONS.filter((q) => q.category === cat.key);
                const catCorrect = catQs.reduce((acc, q) => acc + (answers[q.id] === q.correctIdx ? 1 : 0), 0);
                const catPct = Math.round((catCorrect / catQs.length) * 100);
                return (
                  <div key={cat.key} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{isRtl ? cat.labelAr : cat.labelEn}</span>
                      <span className={catPct >= 80 ? 'text-emerald-400' : catPct >= 60 ? 'text-amber-400' : 'text-rose-400'}>
                        {catCorrect}/{catQs.length} ({catPct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${catPct >= 80 ? 'bg-emerald-500' : catPct >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${catPct}%` }}
                      />
                    </div>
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
                onClick={() => setShowReview((r) => !r)}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center gap-2"
              >
                {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                <span>{isRtl ? 'مراجعة الإجابات' : 'Review Answers'}</span>
              </button>
              <button
                onClick={() => setStep('intro')}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isRtl ? 'إعادة' : 'Retry'}</span>
              </button>
            </div>

            {showReview && (
              <div className="mt-6 pt-6 border-t border-slate-800 space-y-3 text-start">
                {QUESTIONS.map((q) => {
                  const picked = answers[q.id];
                  const ok = picked === q.correctIdx;
                  return (
                    <div key={q.id} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-cyan-400">#{q.id} · {isRtl ? q.skillAr : q.skillEn}</span>
                        {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                      </div>
                      <div className="font-bold text-white" dir="ltr">
                        <MathRenderer html={q.question} dir="ltr" />
                      </div>
                      <div className="text-emerald-300" dir="ltr">
                        ✓ <MathRenderer as="span" html={q.choices[q.correctIdx]} dir="ltr" />
                      </div>
                      {!ok && picked !== undefined && (
                        <div className="text-rose-300" dir="ltr">
                          ✗ <MathRenderer as="span" html={q.choices[picked]} dir="ltr" />
                        </div>
                      )}
                      <p className="text-slate-400">{q.explanationAr}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

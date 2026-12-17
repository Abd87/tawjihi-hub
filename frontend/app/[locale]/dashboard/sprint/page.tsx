'use client';

import { Suspense, useEffect, useState, useRef } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Zap,
  Trophy,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Share2,
  RotateCcw,
  Flame,
  Loader2,
  Medal,
} from 'lucide-react';
import MathRenderer from '@/components/MathRenderer';

interface Choice {
  id: string;
  textAr: string;
  textEn: string;
  isCorrect: boolean;
}

interface SprintQuestion {
  id: string;
  textAr: string;
  textEn: string;
  explanationAr?: string;
  explanationEn?: string;
  choices: Choice[];
  lesson?: { titleAr: string; titleEn: string };
}

interface LeaderboardEntry {
  rank: number;
  id: string;
  nameAr: string;
  nameEn: string;
  trackType: string;
  xp: number;
  sprintsCompleted: number;
  isMe: boolean;
}

function DailySprintContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';
  const challengeScore = searchParams.get('challenge');

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<SprintQuestion[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadSprint = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/student/sprint');
      if (res.ok) {
        const data = await res.json();
        setQuestions(data.questions || []);
        setLeaderboard(data.leaderboard || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSprint();
  }, []);

  useEffect(() => {
    if (phase !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishSprint(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, score]);

  const startSprint = () => {
    setScore(0);
    setCurrentIdx(0);
    setTimeLeft(60);
    setSelectedChoice(null);
    setEarnedXp(0);
    setPhase('playing');
  };

  const finishSprint = async (finalScore: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('done');
    try {
      const res = await fetch('/api/student/sprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'sprint', score: finalScore, total: questions.length || 5 }),
      });
      if (res.ok) {
        const data = await res.json();
        setEarnedXp(data.earnedXp || 0);
        loadSprint();
      }
    } catch {}
  };

  const handleAnswer = (choice: Choice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice.id);
    const nextScore = choice.isCorrect ? score + 1 : score;
    if (choice.isCorrect) setScore(nextScore);

    setTimeout(() => {
      setSelectedChoice(null);
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx((i) => i + 1);
      } else {
        finishSprint(nextScore);
      }
    }, 750);
  };

  const shareChallenge = () => {
    const url = `${window.location.origin}/${locale}/dashboard/sprint?challenge=${score}`;
    const text = isRtl
      ? `حصلت على ${score}/${questions.length} في تحدي الدقيقة الواحدة على توجيهي هب! هل تستطيع هزيمتي؟ 🔥\n${url}`
      : `I scored ${score}/${questions.length} in the 60-Second Sprint on Tawjihi Hub! Can you beat me?\n${url}`;
    if (navigator.share) {
      navigator.share({ title: 'Tawjihi Hub Sprint', text, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const currentQ = questions[currentIdx];

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-28 pb-20 px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <Link
            href={`/${locale}/dashboard`}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white bg-slate-900/70 px-4 py-2 rounded-xl border border-slate-800 text-xs font-bold"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isRtl ? 'العودة للوحة التحكم' : 'Back to Dashboard'}</span>
          </Link>
        </div>

        {challengeScore && (
          <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center gap-3 text-amber-300 text-sm font-bold">
            <Flame className="w-5 h-5 shrink-0" />
            <span>
              {isRtl
                ? `تحدّاك صديقك بنتيجة ${challengeScore}/5 في تحدي الدقيقة الواحدة! هل يمكنك التفوق عليه؟`
                : `Your friend challenged you with ${challengeScore}/5! Can you beat their score?`}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sprint Arena */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black">
                    {isRtl ? 'تحدي الدقيقة الواحدة' : '60-Second Daily Sprint'}
                  </h1>
                  <p className="text-xs text-slate-400">
                    {isRtl ? '5 أسئلة سريعة في 60 ثانية' : '5 rapid-fire questions in 60 seconds'}
                  </p>
                </div>
              </div>
              {phase === 'playing' && (
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-black text-base ${timeLeft <= 15 ? 'bg-rose-500/20 text-rose-400 animate-pulse' : 'bg-cyan-500/15 text-cyan-300'}`}>
                  <Clock className="w-4 h-4" />
                  <span>{timeLeft}s</span>
                </div>
              )}
            </div>

            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
              </div>
            ) : phase === 'ready' ? (
              <div className="text-center py-8 space-y-6">
                <p className="text-slate-300 max-w-md mx-auto leading-relaxed">
                  {isRtl
                    ? 'اختبر سرعتك ودقتك في 5 أسئلة منتقاة من المنهاج. كل إجابة صحيحة تمنحك +20 XP بالإضافة إلى +30 XP مكافأة إتمام التحدي!'
                    : 'Test your speed and accuracy across 5 curriculum questions. Earn +20 XP per correct answer plus +30 XP completion bonus!'}
                </p>
                <button
                  onClick={startSprint}
                  disabled={questions.length === 0}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-base shadow-lg shadow-amber-500/25 transition-all hover:scale-105 disabled:opacity-50"
                >
                  {isRtl ? 'ابدأ التحدي الآن ⚡' : 'Start Sprint Now ⚡'}
                </button>
              </div>
            ) : phase === 'playing' && currentQ ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                  <span>{isRtl ? `السؤال ${currentIdx + 1} من ${questions.length}` : `Question ${currentIdx + 1} of ${questions.length}`}</span>
                  <span>{isRtl ? `النقاط: ${score}` : `Score: ${score}`}</span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-base sm:text-lg font-bold leading-relaxed">
                  <MathRenderer html={isRtl ? currentQ.textAr : currentQ.textEn} />
                </div>

                <div className="space-y-2.5">
                  {currentQ.choices.map((c) => {
                    const isPicked = selectedChoice === c.id;
                    let cls = 'bg-slate-950/60 border-slate-800 hover:border-cyan-500/50 text-slate-200';
                    if (selectedChoice) {
                      if (c.isCorrect) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                      else if (isPicked) cls = 'bg-rose-500/20 border-rose-500 text-rose-300';
                    }
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={!!selectedChoice}
                        onClick={() => handleAnswer(c)}
                        className={`w-full p-4 rounded-xl border text-start font-semibold text-sm flex items-center justify-between gap-3 transition-all ${cls}`}
                      >
                        <MathRenderer html={isRtl ? c.textAr : c.textEn} />
                        {selectedChoice && c.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                        {selectedChoice && isPicked && !c.isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-6">
                <Trophy className="w-16 h-16 text-amber-400 mx-auto" />
                <div>
                  <h2 className="text-3xl font-black text-white">
                    {score} / {questions.length}
                  </h2>
                  <p className="text-emerald-400 font-bold mt-2">
                    {isRtl ? `حصلت على +${earnedXp} نقطة XP!` : `You earned +${earnedXp} XP!`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={shareChallenge}
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm flex items-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{copiedLink ? (isRtl ? 'تم نسخ رابط التحدي!' : 'Challenge link copied!') : (isRtl ? 'تحدَّ صديقاً الآن' : 'Challenge a Friend')}</span>
                  </button>
                  <button
                    onClick={() => { loadSprint(); startSprint(); }}
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isRtl ? 'جولة جديدة' : 'Play Again'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Weekly Leaderboard */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
              <Medal className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-extrabold">
                {isRtl ? 'لوحة الشرف الأسبوعية' : 'Weekly Leaderboard'}
              </h2>
            </div>

            <div className="space-y-2.5">
              {leaderboard.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between p-3 rounded-2xl border ${
                    entry.isMe
                      ? 'bg-cyan-500/15 border-cyan-500/40'
                      : 'bg-slate-950/60 border-slate-800/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      entry.rank === 1 ? 'bg-amber-500 text-slate-950' :
                      entry.rank === 2 ? 'bg-slate-300 text-slate-950' :
                      entry.rank === 3 ? 'bg-orange-600 text-white' :
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {entry.rank}
                    </span>
                    <div className="truncate">
                      <p className="text-sm font-bold truncate">
                        {isRtl ? entry.nameAr : entry.nameEn}
                        {entry.isMe && <span className="ms-1.5 text-[10px] text-cyan-400">({isRtl ? 'أنت' : 'You'})</span>}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {entry.trackType} · {entry.sprintsCompleted} {isRtl ? 'تحديات' : 'sprints'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-amber-400 shrink-0">
                    {entry.xp.toLocaleString()} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DailySprintPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020617] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-cyan-400" /></div>}>
      <DailySprintContent />
    </Suspense>
  );
}

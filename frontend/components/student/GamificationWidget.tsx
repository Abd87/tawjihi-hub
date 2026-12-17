'use client';

import { useState, useEffect } from 'react';
import { Flame, Trophy, Zap, Star, Award, Gift, Check } from 'lucide-react';

interface CourseProgressItem {
  id: string;
  mockProgress?: number;
  mockLessonsCount?: number;
}

interface GamificationWidgetProps {
  courses: CourseProgressItem[];
  isRtl: boolean;
}

const LEVELS = [
  { level: 1, minXp: 0, titleAr: 'طالب طموح', titleEn: 'Rising Scholar' },
  { level: 2, minXp: 150, titleAr: 'متعلّم نشيط', titleEn: 'Active Learner' },
  { level: 3, minXp: 400, titleAr: 'منافس قوي', titleEn: 'Top Contender' },
  { level: 4, minXp: 800, titleAr: 'نجم توجيهي هب', titleEn: 'Tawjihi Hub Star' },
  { level: 5, minXp: 1500, titleAr: 'أسطورة التفوق', titleEn: 'Excellence Legend' },
];

export default function GamificationWidget({ courses, isRtl }: GamificationWidgetProps) {
  const [streakDays, setStreakDays] = useState(1);
  const [activeDays, setActiveDays] = useState<string[]>([]);
  const [bonusXp, setBonusXp] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    // Load bonus XP from Sprint / Pomodoro / Flashcards
    fetch('/api/student/sprint')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.stats?.bonusXp) setBonusXp(d.stats.bonusXp);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      const today = new Date();
      const todayStr = today.toISOString().slice(0, 10);
      const raw = localStorage.getItem('tawjihi_study_streak');
      let data: { dates: string[] } = raw ? JSON.parse(raw) : { dates: [] };
      if (!Array.isArray(data.dates)) data.dates = [];

      if (!data.dates.includes(todayStr)) {
        data.dates.push(todayStr);
        // Keep last 30 days
        data.dates = data.dates.slice(-30);
        localStorage.setItem('tawjihi_study_streak', JSON.stringify(data));
      }

      // Compute consecutive days ending today
      const dateSet = new Set(data.dates);
      let count = 0;
      for (let i = 0; i < 30; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        if (dateSet.has(key)) {
          count++;
        } else {
          break;
        }
      }
      setStreakDays(Math.max(1, count));
      setActiveDays(data.dates);
    } catch {
      setStreakDays(1);
    }
  }, []);

  // Calculate XP from real course progress + daily streak
  const completedLessonsXp = courses.reduce((sum, c) => {
    const pct = c.mockProgress || 0;
    const total = c.mockLessonsCount || 0;
    const done = Math.round((pct / 100) * total);
    return sum + done * 25 + (pct >= 100 ? 100 : 0);
  }, 0);

  const streakXp = streakDays * 30;
  const totalXp = completedLessonsXp + streakXp + bonusXp;

  let currentLevel = LEVELS[0];
  let nextLevel = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (totalXp >= LEVELS[i].minXp) {
      currentLevel = LEVELS[i];
      nextLevel = LEVELS[i + 1] || LEVELS[i];
    }
  }

  const xpIntoLevel = totalXp - currentLevel.minXp;
  const xpSpan = Math.max(1, nextLevel.minXp - currentLevel.minXp);
  const levelProgress =
    nextLevel.level === currentLevel.level
      ? 100
      : Math.min(100, Math.round((xpIntoLevel / xpSpan) * 100));

  // Last 7 days strip
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString(isRtl ? 'ar-JO' : 'en-US', { weekday: 'narrow' });
    return { key, label, active: activeDays.includes(key) || idx === 6 };
  });

  const badges = [
    {
      id: 'first',
      unlocked: totalXp >= 30,
      labelAr: 'بداية قوية',
      labelEn: 'First Step',
      icon: Star,
    },
    {
      id: 'streak3',
      unlocked: streakDays >= 3,
      labelAr: '3 أيام متواصلة',
      labelEn: '3-Day Streak',
      icon: Flame,
    },
    {
      id: 'xp300',
      unlocked: totalXp >= 300,
      labelAr: '300 نقطة XP',
      labelEn: '300 XP',
      icon: Zap,
    },
    {
      id: 'master',
      unlocked: totalXp >= 800,
      labelAr: 'نجم التفوق',
      labelEn: 'Honor Star',
      icon: Award,
    },
  ];

  return (
    <div className="mb-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-brand-950/30 p-5 sm:p-6 shadow-xl backdrop-blur-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Level & XP Bar */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-amber-500 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-brand-500/25">
                {currentLevel.level}
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-400">
                  {isRtl ? `المستوى ${currentLevel.level}` : `Level ${currentLevel.level}`}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {isRtl ? currentLevel.titleAr : currentLevel.titleEn}
                </h3>
              </div>
            </div>
            <div className="text-end">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-black text-xs">
                <Trophy className="w-3.5 h-3.5" />
                {totalXp.toLocaleString()} XP
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-amber-400 transition-all duration-700"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
              <span>{levelProgress}%</span>
              <span>
                {nextLevel.level === currentLevel.level
                  ? isRtl
                    ? 'وصلت لأعلى مستوى!'
                    : 'Max Level Reached!'
                  : isRtl
                    ? `${nextLevel.minXp - totalXp} XP للمستوى ${nextLevel.level}`
                    : `${nextLevel.minXp - totalXp} XP to Lv.${nextLevel.level}`}
              </span>
            </div>
          </div>
        </div>

        {/* Study Streak */}
        <div className="lg:col-span-4 flex flex-col gap-3 border-t lg:border-t-0 lg:border-s border-slate-800 pt-4 lg:pt-0 lg:ps-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" />
              <span className="text-sm font-extrabold text-white">
                {isRtl ? 'سلسلة الدراسة المتواصلة' : 'Study Streak'}
              </span>
            </div>
            <span className="text-sm font-black text-orange-400">
              {streakDays} {isRtl ? (streakDays === 1 ? 'يوم' : 'أيام') : streakDays === 1 ? 'Day' : 'Days'}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {last7Days.map((d) => (
              <div
                key={d.key}
                className={`flex flex-col items-center justify-center py-2 rounded-xl border text-xs font-bold transition-all ${
                  d.active
                    ? 'bg-orange-500/15 border-orange-500/40 text-orange-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500'
                }`}
              >
                <span className="text-[10px] mb-1">{d.label}</span>
                <span className={`w-2 h-2 rounded-full ${d.active ? 'bg-orange-400' : 'bg-slate-700'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="lg:col-span-3 flex flex-col gap-2 border-t lg:border-t-0 lg:border-s border-slate-800 pt-4 lg:pt-0 lg:ps-6">
          <span className="text-xs font-bold text-slate-400">
            {isRtl ? 'أوسمة الإنجاز' : 'Achievement Badges'}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {badges.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.id}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-[11px] font-bold ${
                    b.unlocked
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-950/50 border-slate-800/80 text-slate-500 opacity-60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{isRtl ? b.labelAr : b.labelEn}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Streak Milestones & Rewards Strip */}
      <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300 font-bold">
          <Gift className="w-4 h-4 text-amber-400" />
          <span>{isRtl ? 'مكافآت الاستمرارية:' : 'Streak Rewards:'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { days: 7, code: 'STREAK7', labelAr: '7 أيام: خصم 15%', labelEn: '7d: 15% Off' },
            { days: 14, code: 'STREAK14', labelAr: '14 يوم: خصم 25%', labelEn: '14d: 25% Off' },
          ].map((m) => {
            const unlocked = streakDays >= m.days;
            return (
              <button
                key={m.code}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  navigator.clipboard?.writeText(m.code);
                  setCopiedCode(m.code);
                  setTimeout(() => setCopiedCode(null), 2000);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                  unlocked
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25 cursor-pointer'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                {copiedCode === m.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Gift className="w-3.5 h-3.5" />}
                <span>{isRtl ? m.labelAr : m.labelEn}</span>
                {unlocked && <span className="px-1.5 py-0.5 rounded bg-slate-900 text-amber-400 font-mono text-[10px]">{m.code}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

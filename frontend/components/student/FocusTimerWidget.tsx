'use client';

import { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Sparkles, CheckCircle2, ChevronUp, ChevronDown } from 'lucide-react';

interface FocusTimerWidgetProps {
  isRtl?: boolean;
  compact?: boolean;
}

const MODES = [
  { id: 'focus', minutes: 25, labelAr: 'تركيز 25 د', labelEn: 'Focus 25m' },
  { id: 'sprint', minutes: 15, labelAr: 'سريع 15 د', labelEn: 'Quick 15m' },
  { id: 'break', minutes: 5, labelAr: 'استراحة 5 د', labelEn: 'Break 5m' },
] as const;

export default function FocusTimerWidget({ isRtl = true, compact = false }: FocusTimerWidgetProps) {
  const [modeIndex, setModeIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(MODES[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const [collapsed, setCollapsed] = useState(compact);
  const [xpNotice, setXpNotice] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeMode = MODES[modeIndex];

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {}
  };

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playChime();
          if (activeMode.id !== 'break') {
            fetch('/api/student/sprint', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'pomodoro', minutes: activeMode.minutes }),
            })
              .then((r) => (r.ok ? r.json() : null))
              .then((d) => {
                if (d?.earnedXp) {
                  setXpNotice(isRtl ? `+${d.earnedXp} XP مكتسبة!` : `+${d.earnedXp} XP earned!`);
                  setTimeout(() => setXpNotice(null), 5000);
                }
              })
              .catch(() => {});
          }
          return activeMode.minutes * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, activeMode, isRtl]);

  const selectMode = (idx: number) => {
    setRunning(false);
    setModeIndex(idx);
    setSecondsLeft(MODES[idx].minutes * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/85 backdrop-blur-xl p-4 shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
            <Timer className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-white">
              {isRtl ? 'غرفة التركيز الذكية (Pomodoro)' : 'Smart Focus Timer (Pomodoro)'}
            </h4>
            <p className="text-[11px] text-slate-400">
              {isRtl ? 'أكمل الجلسة واحصل على نقاط XP' : 'Complete a session to earn XP'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-lg font-black text-cyan-300 tabular-nums">
            {mins}:{secs}
          </span>
          {compact && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle focus timer"
            >
              {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {!collapsed && (
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMode(idx)}
                className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                  idx === modeIndex
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                    : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {isRtl ? m.labelAr : m.labelEn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                running
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                  : 'bg-cyan-500 hover:bg-cyan-600 text-slate-950'
              }`}
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{running ? (isRtl ? 'إيقاف مؤقت' : 'Pause') : isRtl ? 'ابدأ التركيز' : 'Start Focus'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(activeMode.minutes * 60);
              }}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              title={isRtl ? 'إعادة ضبط' : 'Reset'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {xpNotice && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{xpNotice}</span>
              <Sparkles className="w-3.5 h-3.5 ms-auto" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

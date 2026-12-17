'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { BrainCircuit, BookOpen, Clock, Trash2, Loader2, Sparkles, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, XCircle, X } from 'lucide-react';
import { Link } from '@/i18n/routing';
import MathRenderer from '@/components/MathRenderer';

interface MistakeChoice {
  id: string;
  textAr: string;
  textEn: string;
  isCorrect: boolean;
}

interface Mistake {
  id: string;
  question: {
    textAr: string;
    textEn: string;
    type: string;
    explanationAr?: string;
    explanationEn?: string;
    choices?: MistakeChoice[];
    section?: {
      titleAr: string;
      titleEn: string;
      quiz?: {
        titleAr: string;
        titleEn: string;
      }
    }
  };
  mistakeCount: number;
  lastAttemptDate: string;
}

export default function MistakesDashboard({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('dashboard');
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [loading, setLoading] = useState(true);
  const [retryMode, setRetryMode] = useState(false);
  const [retryIdx, setRetryIdx] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);

  useEffect(() => {
    fetchMistakes();
  }, []);

  const fetchMistakes = async () => {
    try {
      const res = await fetch('/api/student/mistakes');
      if (res.ok) {
        const data = await res.json();
        setMistakes(data.mistakes);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const removeMistake = async (id: string) => {
    try {
      await fetch(`/api/student/mistakes?id=${id}`, { method: 'DELETE' });
      setMistakes(prev => prev.filter(m => m.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] font-sans">
      
      <div className="pt-28 pb-20 px-4 max-w-7xl mx-auto space-y-6">
        
        {/* Back Button */}
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors bg-slate-900/60 hover:bg-slate-800 px-4 py-2 rounded-xl border border-slate-800 text-xs font-bold"
          >
            {locale === 'ar' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            <span>{locale === 'ar' ? 'العودة للوحة التحكم' : 'Back to Dashboard'}</span>
          </Link>
        </div>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-800 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <BrainCircuit className="w-8 h-8 text-brand-500" />
              <h1 className="text-3xl font-bold text-white">
                {locale === 'ar' ? 'بنك الأخطاء' : 'Mistake Bank'}
              </h1>
            </div>
            <p className="text-slate-400 max-w-xl">
              {locale === 'ar' 
                ? 'يتم هنا حفظ الأسئلة التي أخطأت فيها أثناء حل الاختبارات. راجعها باستمرار لضمان عدم تكرار الخطأ.'
                : 'Questions you answered incorrectly are automatically saved here. Review them to master your weak points.'}
            </p>
          </div>
          
          <button 
            disabled={mistakes.length === 0}
            onClick={() => {
              setRetryIdx(0);
              setSelectedChoiceId(null);
              setRetryMode(true);
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${mistakes.length > 0 ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/25' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
          >
            <Sparkles className="w-5 h-5" />
            {locale === 'ar' ? 'صفّر أخطاءك (اختبار ذكي)' : 'Zero-Out Mistakes Quiz'}
          </button>
        </div>

        {/* Interactive Mistake Retry Quiz */}
        {retryMode && mistakes.length > 0 && (() => {
          const safeIdx = Math.min(retryIdx, mistakes.length - 1);
          const current = mistakes[safeIdx];
          const choices = current?.question?.choices || [];
          return (
            <div className="mb-8 rounded-3xl border border-brand-500/40 bg-slate-900/90 p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-brand-400 font-black text-sm">
                  <Sparkles className="w-5 h-5" />
                  <span>{locale === 'ar' ? `وضع صفّر أخطاءك — سؤال ${safeIdx + 1} من ${mistakes.length}` : `Mistake Retry — ${safeIdx + 1} of ${mistakes.length}`}</span>
                </div>
                <button
                  onClick={() => setRetryMode(false)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-lg font-bold text-white">
                <MathRenderer html={locale === 'ar' ? current.question.textAr : current.question.textEn} />
              </div>

              <div className="space-y-2.5">
                {choices.map((c) => {
                  const picked = selectedChoiceId === c.id;
                  let cls = 'bg-slate-950/60 border-slate-800 hover:border-brand-500/50 text-slate-200';
                  if (selectedChoiceId) {
                    if (c.isCorrect) cls = 'bg-emerald-500/20 border-emerald-500 text-emerald-300';
                    else if (picked) cls = 'bg-rose-500/20 border-rose-500 text-rose-300';
                  }
                  return (
                    <button
                      key={c.id}
                      disabled={!!selectedChoiceId}
                      onClick={async () => {
                        setSelectedChoiceId(c.id);
                        if (c.isCorrect) {
                          await removeMistake(current.id);
                          setTimeout(() => {
                            setSelectedChoiceId(null);
                            if (mistakes.length <= 1) setRetryMode(false);
                          }, 900);
                        } else {
                          setTimeout(() => {
                            setSelectedChoiceId(null);
                            setRetryIdx((i) => (i + 1) % mistakes.length);
                          }, 1200);
                        }
                      }}
                      className={`w-full p-4 rounded-xl border text-start font-semibold text-sm flex items-center justify-between gap-3 transition-all ${cls}`}
                    >
                      <MathRenderer html={locale === 'ar' ? c.textAr : c.textEn} />
                      {selectedChoiceId && c.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {selectedChoiceId && picked && !c.isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          </div>
        ) : mistakes.length === 0 ? (
          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-12 text-center">
            <AlertCircle className="w-12 h-12 text-brand-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              {locale === 'ar' ? 'بنك الأخطاء فارغ' : 'Your Mistake Bank is Empty!'}
            </h3>
            <p className="text-slate-400">
              {locale === 'ar' ? 'رائع! ليس لديك أي أخطاء مسجلة حالياً.' : 'Great job! You have no recorded mistakes.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {mistakes.map(mistake => (
              <div key={mistake.id} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 group hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-rose-500/10 text-rose-400 rounded-full">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {locale === 'ar' ? 'أخطأت فيها' : 'Failed'} {mistake.mistakeCount} {locale === 'ar' ? 'مرات' : 'times'}
                  </div>
                  <button 
                    onClick={() => removeMistake(mistake.id)}
                    className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                    title={locale === 'ar' ? 'حذف من البنك' : 'Remove from bank'}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <MathRenderer as="h4" className="text-lg text-white font-medium mb-2" html={locale === 'ar' ? mistake.question.textAr : mistake.question.textEn} />
                
                {(mistake.question.explanationAr || mistake.question.explanationEn) && (
                  <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <p className="text-sm text-brand-400 font-semibold mb-1">{locale === 'ar' ? 'الشرح:' : 'Explanation:'}</p>
                    <MathRenderer as="p" className="text-sm text-slate-300" html={(locale === 'ar' ? mistake.question.explanationAr : mistake.question.explanationEn) || ''} />
                  </div>
                )}
                
                <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    {locale === 'ar' ? mistake.question.section?.quiz?.titleAr : mistake.question.section?.quiz?.titleEn}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {new Date(mistake.lastAttemptDate).toLocaleDateString(locale === 'ar' ? 'ar-JO' : 'en-US')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

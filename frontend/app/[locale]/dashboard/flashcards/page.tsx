'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Layers,
  RotateCw,
  Check,
  Repeat,
  ArrowRight,
  ArrowLeft,
  Trophy,
  Loader2,
  Sparkles,
} from 'lucide-react';

interface FlashcardItem {
  id: string;
  front: string;
  hint?: string;
  backAr: string;
  example?: string;
}

interface FlashcardDeck {
  id: string;
  titleAr: string;
  titleEn: string;
  category: string;
  cards: FlashcardItem[];
}

export default function FlashcardsPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';

  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [activeDeck, setActiveDeck] = useState<FlashcardDeck | null>(null);
  const [queue, setQueue] = useState<FlashcardItem[]>([]);
  const [masteredCount, setMasteredCount] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [earnedXp, setEarnedXp] = useState(0);

  useEffect(() => {
    fetch('/api/student/flashcards')
      .then((r) => r.json())
      .then((d) => {
        const list = d.decks || [];
        setDecks(list);
        if (list.length > 0) {
          selectDeck(list[0]);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const selectDeck = (deck: FlashcardDeck) => {
    setActiveDeck(deck);
    setQueue([...deck.cards]);
    setMasteredCount(0);
    setFlipped(false);
    setEarnedXp(0);
  };

  const handleKnown = () => {
    if (queue.length === 0) return;
    const nextQueue = queue.slice(1);
    setQueue(nextQueue);
    setMasteredCount((c) => c + 1);
    setFlipped(false);

    if (nextQueue.length === 0) {
      fetch('/api/student/sprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'flashcards' }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.earnedXp) setEarnedXp(d.earnedXp);
        })
        .catch(() => {});
    }
  };

  const handleReviewAgain = () => {
    if (queue.length === 0) return;
    const [current, ...rest] = queue;
    setQueue([...rest, current]);
    setFlipped(false);
  };

  const totalCards = activeDeck?.cards.length || 0;
  const currentCard = queue[0];
  const progressPct = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-28 pb-20 px-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <Link
            href={`/${locale}/dashboard`}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white bg-slate-900/70 px-4 py-2 rounded-xl border border-slate-800 text-xs font-bold"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isRtl ? 'العودة للوحة التحكم' : 'Back to Dashboard'}</span>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/15 text-cyan-400">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black">
                {isRtl ? 'بطاقات المراجعة السريعة' : 'Interactive Swipe Flashcards'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                {isRtl ? 'اضغط لقلب البطاقة ثم اختر: أعرفها أو راجعها لاحقاً' : 'Tap to flip, then mark as Mastered or Review Again'}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
          </div>
        ) : (
          <>
            {/* Deck Selector */}
            <div className="flex flex-wrap gap-2.5">
              {decks.map((deck) => (
                <button
                  key={deck.id}
                  onClick={() => selectDeck(deck)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    activeDeck?.id === deck.id
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isRtl ? deck.titleAr : deck.titleEn} ({deck.cards.length})
                </button>
              ))}
            </div>

            {/* Progress Bar */}
            {activeDeck && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>{isRtl ? `تم إتقان ${masteredCount} من ${totalCards}` : `Mastered ${masteredCount} of ${totalCards}`}</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500" style={{ width: `${progressPct}%` }} />
                </div>
              </div>
            )}

            {/* Flashcard Stage */}
            {currentCard ? (
              <div className="space-y-6">
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="w-full min-h-[280px] rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-8 flex flex-col items-center justify-center text-center shadow-2xl hover:border-cyan-500/50 transition-all cursor-pointer"
                >
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-cyan-300 text-[11px] font-bold mb-5">
                    {flipped ? (isRtl ? 'المعنى بالعربية' : 'Arabic Meaning') : currentCard.hint || 'English'}
                  </span>

                  {!flipped ? (
                    <div className="space-y-4">
                      <h2 className="text-2xl sm:text-4xl font-black text-white" dir="ltr">
                        {currentCard.front}
                      </h2>
                      {currentCard.example && (
                        <p className="text-sm text-slate-400 italic max-w-lg mx-auto" dir="ltr">
                          “{currentCard.example}”
                        </p>
                      )}
                    </div>
                  ) : (
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-300 leading-relaxed">
                      {currentCard.backAr}
                    </h2>
                  )}

                  <span className="mt-8 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <RotateCw className="w-3.5 h-3.5" />
                    {isRtl ? 'اضغط لقلب البطاقة' : 'Click to flip'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleReviewAgain}
                    className="py-4 rounded-2xl bg-slate-900 border border-amber-500/40 hover:bg-amber-500/15 text-amber-300 font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <Repeat className="w-5 h-5" />
                    <span>{isRtl ? 'راجعها لاحقاً' : 'Review Again'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleKnown}
                    className="py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                  >
                    <Check className="w-5 h-5" />
                    <span>{isRtl ? 'حفظتها!' : 'Mastered!'}</span>
                  </button>
                </div>
              </div>
            ) : activeDeck && (
              <div className="rounded-3xl border border-emerald-500/30 bg-slate-900/70 p-10 text-center space-y-5">
                <Trophy className="w-14 h-14 text-amber-400 mx-auto" />
                <h2 className="text-2xl font-black">
                  {isRtl ? 'أحسنت! أتقنت جميع بطاقات هذه المجموعة 🎉' : 'Awesome! You mastered this deck 🎉'}
                </h2>
                {earnedXp > 0 && (
                  <p className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 text-sm font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>{isRtl ? `+${earnedXp} نقطة XP مكتسبة!` : `+${earnedXp} XP earned!`}</span>
                  </p>
                )}
                <div>
                  <button
                    onClick={() => selectDeck(activeDeck)}
                    className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-sm"
                  >
                    {isRtl ? 'إعادة المراجعة' : 'Practice Again'}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';

interface TypingHeroTitleProps {
  titleFirst: string;
  titleGradient: string;
  titleSecond: string;
}

export default function TypingHeroTitle({
  titleFirst,
  titleGradient,
  titleSecond,
}: TypingHeroTitleProps) {
  const fullFirst = `${titleFirst} `;
  const totalLength = fullFirst.length + titleGradient.length + titleSecond.length;

  const [charCount, setCharCount] = useState(totalLength);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    setHasStarted(true);
    setCharCount(0);
  }, [titleFirst, titleGradient, titleSecond]);

  useEffect(() => {
    if (!hasStarted) return;

    if (charCount < totalLength) {
      const timeout = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 48);
      return () => clearTimeout(timeout);
    }

    const pauseTimeout = setTimeout(() => {
      setCharCount(0);
    }, 4500);
    return () => clearTimeout(pauseTimeout);
  }, [charCount, totalLength, hasStarted]);

  const firstLen = fullFirst.length;
  const gradLen = titleGradient.length;

  const visibleFirst = fullFirst.slice(0, Math.min(charCount, firstLen));
  const visibleGrad =
    charCount > firstLen
      ? titleGradient.slice(0, Math.min(charCount - firstLen, gradLen))
      : '';
  const visibleSecond =
    charCount > firstLen + gradLen
      ? titleSecond.slice(0, charCount - firstLen - gradLen)
      : '';

  const showSecondLine = charCount > firstLen + gradLen;

  return (
    <h1
      aria-label={`${titleFirst} ${titleGradient} ${titleSecond}`}
      className="relative text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-tight"
    >
      {/* Invisible placeholder preserves exact height to prevent layout shift */}
      <span className="invisible select-none pointer-events-none block" aria-hidden="true">
        {titleFirst} {titleGradient}
        <br />
        {titleSecond}
      </span>

      {/* Animated typing layer */}
      <span className="absolute inset-0 block">
        {visibleFirst}
        <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-amber-500 bg-clip-text text-transparent drop-shadow-sm">
          {visibleGrad}
        </span>
        {showSecondLine && <br />}
        <span className="text-slate-100">{visibleSecond}</span>
        <span
          aria-hidden="true"
          className="inline-block w-[3px] h-[0.85em] bg-brand-400 align-middle mx-1 animate-pulse rounded-full"
        />
      </span>
    </h1>
  );
}

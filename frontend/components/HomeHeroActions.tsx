'use client';

import { useState, useEffect } from 'react';
import { Link } from '@/i18n/routing';
import {
  LogIn,
  UserPlus,
  LayoutDashboard,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Compass,
  Sparkles,
} from 'lucide-react';

interface HomeHeroActionsProps {
  locale: string;
}

export default function HomeHeroActions({ locale }: HomeHeroActionsProps) {
  const isRtl = locale === 'ar';
  const [user, setUser] = useState<{ nameAr?: string; nameEn?: string; role?: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const syncUser = () => {
      try {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener('local-storage-update', syncUser);
    window.addEventListener('storage', syncUser);
    return () => {
      window.removeEventListener('local-storage-update', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, []);

  const getDashboardHref = () => {
    if (!user) return '/login';
    if (user.role === 'TEACHER') return '/studio';
    if (user.role === 'PARENT') return '/parent/dashboard';
    if (user.role === 'ADMIN') return '/admin/courses';
    return '/dashboard';
  };

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const displayName = isRtl
    ? user?.nameAr || user?.nameEn || ''
    : user?.nameEn || user?.nameAr || '';

  return (
    <div className="mt-10 w-full flex flex-col items-center gap-8">
      {/* Main Hero Buttons */}
      {mounted && user ? (
        <div className="flex flex-col items-center gap-4 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>
              {isRtl
                ? `أهلاً بعودتك${displayName ? `، ${displayName}` : ''}! حسابك مسجّل وجاهز.`
                : `Welcome back${displayName ? `, ${displayName}` : ''}! You are signed in.`}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href={getDashboardHref()}
              className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[240px] px-7 py-4 rounded-2xl text-base font-extrabold text-white bg-gradient-to-r from-brand-500 to-amber-600 hover:from-brand-600 hover:to-amber-700 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>{isRtl ? 'الذهاب إلى لوحة التحكم' : 'Go to My Dashboard'}</span>
              <ForwardArrow className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>

            <Link
              href="/library"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-w-[200px] px-6 py-4 rounded-2xl text-base font-bold text-slate-200 hover:text-white border border-slate-700/80 bg-slate-900/60 hover:bg-slate-900 transition-all duration-300"
            >
              <BookOpen className="w-5 h-5 text-brand-400" />
              <span>{isRtl ? 'المكتبة العامة' : 'Public Library'}</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/register"
            className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[230px] px-7 py-4 rounded-2xl text-base font-extrabold text-white bg-gradient-to-r from-brand-500 to-amber-600 hover:from-brand-600 hover:to-amber-700 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300"
          >
            <UserPlus className="w-5 h-5" />
            <span>{isRtl ? 'إنشاء حساب جديد (Sign Up)' : 'Create Free Account'}</span>
            <ForwardArrow className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[210px] px-7 py-4 rounded-2xl text-base font-bold text-white border border-slate-700 bg-slate-900/70 hover:bg-slate-800/90 hover:border-brand-500/50 transition-all duration-300"
          >
            <LogIn className="w-5 h-5 text-brand-400" />
            <span>{isRtl ? 'تسجيل الدخول (Log In)' : 'Sign In'}</span>
          </Link>
        </div>
      )}

      {/* Quick Start 3-Step Guide */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-3.5 text-start">
        <Link
          href="/register"
          className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/90 hover:border-brand-500/40 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-500/15 text-brand-400 font-black flex items-center justify-center shrink-0 text-sm">
            1
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              {isRtl ? 'سجّل دخولك أو أنشئ حساباً' : 'Sign Up or Log In'}
            </p>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {isRtl
                ? 'استخدم أزرار الدخول بالأعلى أو في شريط التنقل للبدء خلال ثوانٍ.'
                : 'Use the buttons above or in the top bar to get started in seconds.'}
            </p>
          </div>
        </Link>

        <a
          href="#tracks-section"
          className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/90 hover:border-brand-500/40 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 font-black flex items-center justify-center shrink-0 text-sm">
            2
          </div>
          <div>
            <p className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>{isRtl ? 'اختر مسارك الدراسي' : 'Choose Your Track'}</span>
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
            </p>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {isRtl
                ? 'أكاديمي أو BTEC مهني مع مكتبة عامة مجانية للجميع.'
                : 'Academic or BTEC Vocational, plus a free Public Library.'}
            </p>
          </div>
        </a>

        <Link
          href={mounted && user ? getDashboardHref() : '/login'}
          className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/90 hover:border-emerald-500/40 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 font-black flex items-center justify-center shrink-0 text-sm">
            3
          </div>
          <div>
            <p className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>{isRtl ? 'افتح لوحة التحكم' : 'Open Your Dashboard'}</span>
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-400" />
            </p>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {isRtl
                ? 'عند عودتك للموقع، تجد زر "لوحة التحكم" دائماً في أعلى الشاشة وهنا.'
                : 'Whenever you return, your Dashboard button is always at the top and right here.'}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

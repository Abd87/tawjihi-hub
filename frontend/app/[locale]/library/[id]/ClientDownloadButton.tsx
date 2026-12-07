'use client';

import { useState } from 'react';
import { Download, Lock, MessageCircle, X } from 'lucide-react';

interface ClientDownloadButtonProps {
  docId: string;
  fileUrl: string;
  title: string;
  initialDownloads: number;
  isLocked?: boolean;
  price?: number;
  isRtl: boolean;
}

export default function ClientDownloadButton({
  docId,
  fileUrl,
  title,
  initialDownloads,
  isLocked = false,
  price = 0,
  isRtl,
}: ClientDownloadButtonProps) {
  const [downloads, setDownloads] = useState(initialDownloads || 0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const handleDownload = () => {
    setDownloads((prev) => prev + 1);
    fetch(`/api/library/${docId}/download`, {
      method: 'POST',
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.downloads === 'number') {
          setDownloads(data.downloads);
        }
      })
      .catch(() => {});
  };

  if (isLocked) {
    return (
      <>
        <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setShowPurchaseModal(true)}
            className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg shadow-amber-500/20"
          >
            <Lock className="w-5 h-5" />
            <span>
              {isRtl ? `مقفل — شراء الدوسية (${price} د.أ)` : `Locked — Buy (${price} JD)`}
            </span>
          </button>
          <span className="text-xs font-semibold text-amber-400">
            {isRtl ? 'لشراء هذه الدوسية يرجى التواصل على الواتساب' : 'Contact WhatsApp to purchase'}
          </span>
        </div>

        {showPurchaseModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
              <button
                type="button"
                onClick={() => setShowPurchaseModal(false)}
                className="absolute top-4 end-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Lock className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black text-white">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {isRtl
                    ? 'لشراء هذه الدوسية يرجى التواصل على الواتساب.'
                    : 'To purchase this booklet, please contact us on WhatsApp.'}
                </p>
              </div>

              <div className="py-3 px-4 rounded-2xl bg-slate-950 border border-slate-800 inline-flex items-center justify-center gap-2">
                <span className="text-xs font-bold text-slate-400">
                  {isRtl ? 'ثمن الدوسية:' : 'Price:'}
                </span>
                <span className="text-lg font-black text-amber-400">
                  {price} {isRtl ? 'دينار أردني' : 'JD'}
                </span>
              </div>

              <a
                href={`https://wa.me/962790881392?text=${encodeURIComponent(
                  isRtl
                    ? `مرحباً، أرغب بشراء الدوسية: ${title} (السعر: ${price} دينار أردني)`
                    : `Hello, I would like to purchase: ${title} (Price: ${price} JD)`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{isRtl ? 'تواصل عبر واتساب للشراء' : 'Buy via WhatsApp'}</span>
              </a>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full sm:w-auto">
      <a
        href={fileUrl}
        target="_blank"
        rel="noreferrer"
        onClick={handleDownload}
        className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/20"
      >
        <Download className="w-5 h-5" />
        {isRtl ? 'تحميل الملف الآن' : 'Download Now'}
      </a>
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
        <Download className="w-3.5 h-3.5 text-emerald-400" />
        {downloads.toLocaleString(isRtl ? 'ar-EG' : 'en-US')}{' '}
        {isRtl ? 'مرة تحميل' : downloads === 1 ? 'download' : 'downloads'}
      </span>
    </div>
  );
}

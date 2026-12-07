'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';

interface ClientDownloadButtonProps {
  docId: string;
  fileUrl: string;
  initialDownloads: number;
  isRtl: boolean;
}

export default function ClientDownloadButton({
  docId,
  fileUrl,
  initialDownloads,
  isRtl,
}: ClientDownloadButtonProps) {
  const [downloads, setDownloads] = useState(initialDownloads || 0);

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

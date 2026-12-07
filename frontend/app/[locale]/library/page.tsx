'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { BookOpen, FileText, Search, Loader2, Download, X, Lock, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function PublicLibraryPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';

  const [documents, setDocuments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lockedModalDoc, setLockedModalDoc] = useState<any | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterType, setFilterType] = useState('');

  const fetchDocuments = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams({ publishedOnly: 'true' });
      if (filterGrade) query.append('grade', filterGrade);
      if (filterSubject) query.append('subject', filterSubject);
      if (filterType) query.append('type', filterType);
      
      const res = await fetch('/api/library?' + query.toString());
      const data = await res.json();
      setDocuments(data.documents || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [filterGrade, filterSubject, filterType]);

  const handleDownload = (docId: string) => {
    setDocuments(prev =>
      prev.map(d => (d.id === docId ? { ...d, downloads: (d.downloads || 0) + 1 } : d))
    );
    fetch(`/api/library/${docId}/download`, {
      method: 'POST',
      keepalive: true,
    })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && typeof data.downloads === 'number') {
          setDocuments(prev =>
            prev.map(d => (d.id === docId ? { ...d, downloads: data.downloads } : d))
          );
        }
      })
      .catch(() => {});
  };

  const filteredDocuments = documents.filter((doc) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (doc.titleAr && doc.titleAr.toLowerCase().includes(q)) ||
      (doc.titleEn && doc.titleEn.toLowerCase().includes(q)) ||
      (doc.descriptionAr && doc.descriptionAr.toLowerCase().includes(q)) ||
      (doc.descriptionEn && doc.descriptionEn.toLowerCase().includes(q))
    );
  });

  const GRADE_LABELS: any = {
    'GRADE_12': isRtl ? 'توجيهي' : 'Grade 12',
    'GRADE_11': isRtl ? 'أول ثانوي' : 'Grade 11',
    'GRADE_10': isRtl ? 'عاشر' : 'Grade 10',
    'FOUNDATION': isRtl ? 'تأسيس' : 'Foundation',
  };

  const SUBJECT_LABELS: any = {
    'MATH': isRtl ? 'رياضيات' : 'Math',
    'PHYSICS': isRtl ? 'فيزياء' : 'Physics',
    'CHEMISTRY': isRtl ? 'كيمياء' : 'Chemistry',
    'BIOLOGY': isRtl ? 'أحياء' : 'Biology',
    'ENGLISH': isRtl ? 'لغة إنجليزية' : 'English',
    'ARABIC': isRtl ? 'لغة عربية' : 'Arabic',
  };

  const TYPE_LABELS: any = {
    'SUMMARY': isRtl ? 'دوسية / ملخص' : 'Summary',
    'WORKSHEET': isRtl ? 'ورقة عمل' : 'Worksheet',
    'EXAM': isRtl ? 'امتحان سابق' : 'Past Paper',
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-brand-500/10 text-brand-400 rounded-full mb-2">
            <BookOpen className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white">{isRtl ? 'المكتبة العامة' : 'Public Library'}</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            {isRtl ? 'حمل أحدث الدوسيات وأوراق العمل والامتحانات مجاناً لجميع المواد.' : 'Download the latest summaries, worksheets, and past papers for all subjects free of charge.'}
          </p>
        </div>

        {/* Filters & Quick Search */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 space-y-4 mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isRtl
                  ? 'ابحث بسرعة باسم الدوسية، ورقة العمل، أو الامتحان...'
                  : 'Quick search by title or description...'
              }
              className="w-full bg-slate-950 border border-slate-800 focus:border-brand-500 rounded-2xl ps-12 pe-10 py-3.5 text-white placeholder:text-slate-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 -translate-y-1/2 end-3 p-1.5 text-slate-400 hover:text-white rounded-lg"
                title={isRtl ? 'مسح البحث' : 'Clear search'}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <label className="text-sm font-bold text-slate-300">{isRtl ? 'الصف' : 'Grade'}</label>
            <select value={filterGrade} onChange={e => setFilterGrade(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
              <option value="">{isRtl ? 'الكل' : 'All'}</option>
              <option value="GRADE_12">{isRtl ? 'توجيهي' : 'Grade 12'}</option>
              <option value="GRADE_11">{isRtl ? 'أول ثانوي' : 'Grade 11'}</option>
              <option value="GRADE_10">{isRtl ? 'عاشر' : 'Grade 10'}</option>
              <option value="FOUNDATION">{isRtl ? 'تأسيس' : 'Foundation'}</option>
            </select>
          </div>
          <div className="flex-1 space-y-2">
            <label className="text-sm font-bold text-slate-300">{isRtl ? 'المادة' : 'Subject'}</label>
            <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
              <option value="">{isRtl ? 'الكل' : 'All'}</option>
              <option value="MATH">{isRtl ? 'رياضيات' : 'Math'}</option>
              <option value="PHYSICS">{isRtl ? 'فيزياء' : 'Physics'}</option>
              <option value="CHEMISTRY">{isRtl ? 'كيمياء' : 'Chemistry'}</option>
              <option value="BIOLOGY">{isRtl ? 'أحياء' : 'Biology'}</option>
              <option value="ENGLISH">{isRtl ? 'لغة إنجليزية' : 'English'}</option>
              <option value="ARABIC">{isRtl ? 'لغة عربية' : 'Arabic'}</option>
            </select>
          </div>
          <div className="flex-1 space-y-2">
            <label className="text-sm font-bold text-slate-300">{isRtl ? 'النوع' : 'Type'}</label>
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
              <option value="">{isRtl ? 'الكل' : 'All'}</option>
              <option value="SUMMARY">{isRtl ? 'دوسية / ملخص' : 'Summary'}</option>
              <option value="WORKSHEET">{isRtl ? 'ورقة عمل' : 'Worksheet'}</option>
              <option value="EXAM">{isRtl ? 'امتحان سابق' : 'Past Paper'}</option>
            </select>
          </div>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500">
              <Loader2 className="w-10 h-10 animate-spin text-brand-500 mb-4" />
              <span>{isRtl ? 'جاري تحميل المكتبة...' : 'Loading library...'}</span>
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="col-span-full py-20 text-center bg-slate-900/30 border border-slate-800 rounded-3xl">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{isRtl ? 'لا يوجد ملفات' : 'No Documents Found'}</h3>
              <p className="text-slate-400">{isRtl ? 'لم يتم العثور على أي ملفات تطابق بحثك.' : 'No documents match your search criteria.'}</p>
            </div>
          ) : (
            filteredDocuments.map(doc => (
              <div key={doc.id} className="group bg-slate-900 border border-slate-800 hover:border-brand-500/50 rounded-3xl p-6 flex flex-col gap-4 transition-all">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-brand-500/10 text-brand-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-bold text-slate-300">
                    <Download className="w-3.5 h-3.5 text-brand-400" />
                    {(doc.downloads || 0).toLocaleString(isRtl ? 'ar-EG' : 'en-US')} {isRtl ? 'تحميل' : 'downloads'}
                  </span>
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-white font-bold text-xl mb-2 line-clamp-2">{isRtl ? doc.titleAr : doc.titleEn}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-bold mt-2">
                    <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded-md">{GRADE_LABELS[doc.grade] || doc.grade}</span>
                    <span className="bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded-md">{SUBJECT_LABELS[doc.subject] || doc.subject}</span>
                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md">{TYPE_LABELS[doc.type] || doc.type}</span>
                    {doc.isLocked && (
                      <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 px-2 py-1 rounded-md inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        {doc.price || 0} {isRtl ? 'د.أ' : 'JD'}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3 mt-auto pt-4">
                    {doc.isLocked ? (
                      <button
                        type="button"
                        onClick={() => setLockedModalDoc(doc)}
                        className="flex-1 w-full text-center py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-1.5"
                      >
                        <Lock className="w-4 h-4" />
                        <span>{isRtl ? 'مقفل — لشراء الدوسية' : 'Locked — Buy'}</span>
                      </button>
                    ) : (
                      <a 
                        href={doc.fileUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        onClick={() => handleDownload(doc.id)}
                        className="flex-1 w-full text-center py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold rounded-xl transition-colors shadow-lg shadow-brand-500/20"
                      >
                        {isRtl ? 'تحميل' : 'Download'}
                      </a>
                    )}
                    <Link
                      href={`/${locale}/library/${doc.id}`}
                      className="flex-1 w-full text-center py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold rounded-xl transition-colors"
                    >
                      {isRtl ? 'مشاركة' : 'Share'}
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Locked Document Purchase Modal */}
      {lockedModalDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
            <button
              type="button"
              onClick={() => setLockedModalDoc(null)}
              className="absolute top-4 end-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">
                {isRtl ? lockedModalDoc.titleAr : lockedModalDoc.titleEn}
              </h3>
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
                {lockedModalDoc.price || 0} {isRtl ? 'دينار أردني' : 'JD'}
              </span>
            </div>

            <a
              href={`https://wa.me/962790881392?text=${encodeURIComponent(
                isRtl
                  ? `مرحباً، أرغب بشراء الدوسية: ${lockedModalDoc.titleAr} (السعر: ${lockedModalDoc.price || 0} دينار أردني)`
                  : `Hello, I would like to purchase: ${lockedModalDoc.titleEn} (Price: ${lockedModalDoc.price || 0} JD)`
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
    </div>
  );
}
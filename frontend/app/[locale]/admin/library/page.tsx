'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { UploadCloud, BookOpen, Trash2, Plus, Loader2, FileText, CheckCircle, Link as LinkIcon, Download, Lock, Unlock } from 'lucide-react';

export default function AdminLibraryPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ar';
  const isRtl = locale === 'ar';

  const [documents, setDocuments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'FILE' | 'LINK'>('FILE');
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    titleAr: '',
    titleEn: '',
    descriptionAr: '',
    descriptionEn: '',
    grade: 'GRADE_12',
    subject: 'MATH',
    type: 'SUMMARY',
    externalUrl: '',
    isLocked: false,
    price: '0',
  });

  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/library');
      const data = await res.json();
      setDocuments(data.documents || []);
    } catch (err) {
      alert('Failed to load documents');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadMethod === 'FILE' && !file) return alert(isRtl ? 'الرجاء اختيار ملف' : 'Please select a file');
    if (uploadMethod === 'LINK' && !formData.externalUrl) return alert(isRtl ? 'الرجاء إدخال الرابط' : 'Please enter a URL');
    
    setIsUploading(true);
    try {
      let finalUrl = formData.externalUrl;

      if (uploadMethod === 'FILE' && file) {
        const uploadData = new FormData();
        uploadData.append('file', file);
        
        const uploadRes = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') },
          body: uploadData
        });
        
        let uploadJson: any;
        try {
          uploadJson = await uploadRes.json();
        } catch (e) {
          if (uploadRes.status === 413) throw new Error(isRtl ? 'حجم الملف كبير جداً (الحد الأقصى 4.5 ميجا). يرجى ضغطه أو اختيار "رابط خارجي" لوضع رابط لجوجل درايف.' : 'File too large (max 4.5MB). Please compress it or use external link.');
          throw new Error('Server error during upload');
        }
        if (!uploadRes.ok) throw new Error(uploadJson.error || 'Upload failed');
        finalUrl = uploadJson.url;
      }
      
      const docRes = await fetch('/api/library', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify({ ...formData, fileUrl: finalUrl })
      });
      
      if (!docRes.ok) {
        const errText = await docRes.text();
        throw new Error('Failed to save document: ' + errText);
      }
      
      alert(isRtl ? 'تم الرفع بنجاح' : 'Uploaded successfully');
      setShowForm(false);
      setFile(null);
      setFormData({ ...formData, titleAr: '', titleEn: '', externalUrl: '', isLocked: false, price: '0' });
      fetchDocuments();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleToggleLock = async (doc: any) => {
    const nextLocked = !doc.isLocked;
    let nextPrice = Number(doc.price) || 0;
    if (nextLocked && nextPrice <= 0) {
      const input = prompt(
        isRtl ? 'أدخل سعر هذه الدوسية (بالدينار الأردني):' : 'Enter price for this locked document (JD):',
        '5'
      );
      if (input === null) return;
      nextPrice = Math.max(0, Number(input) || 0);
    }
    try {
      const res = await fetch('/api/library/' + doc.id, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
        body: JSON.stringify({ isLocked: nextLocked, price: nextPrice }),
      });
      if (res.ok) {
        const data = await res.json();
        setDocuments(docs => docs.map(d => (d.id === doc.id ? data.document : d)));
      }
    } catch {
      alert(isRtl ? 'تعذّر تحديث حالة القفل' : 'Failed to update lock status');
    }
  };

  const handleEditPrice = async (doc: any) => {
    const input = prompt(
      isRtl ? 'تعديل سعر الدوسية (بالدينار الأردني):' : 'Edit price (JD):',
      String(doc.price || 0)
    );
    if (input === null) return;
    const nextPrice = Math.max(0, Number(input) || 0);
    try {
      const res = await fetch('/api/library/' + doc.id, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
        body: JSON.stringify({ price: nextPrice }),
      });
      if (res.ok) {
        const data = await res.json();
        setDocuments(docs => docs.map(d => (d.id === doc.id ? data.document : d)));
      }
    } catch {
      alert(isRtl ? 'تعذّر تحديث السعر' : 'Failed to update price');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(isRtl ? 'هل أنت متأكد من الحذف؟' : 'Are you sure?')) return;
    try {
      const res = await fetch('/api/library/' + id, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
      });
      if (res.ok) {
        alert('Deleted successfully');
        setDocuments(docs => docs.filter(d => d.id !== id));
      }
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-brand-500/10 text-brand-400 rounded-xl">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">{isRtl ? 'إدارة المكتبة العامة' : 'Library Management'}</h1>
              <p className="text-sm text-slate-400">{isRtl ? 'رفع الدوسيات وأوراق العمل للطلاب' : 'Upload summaries & worksheets'}</p>
            </div>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all"
          >
            <Plus className="w-5 h-5" />
            {isRtl ? 'إضافة ملف جديد' : 'Add Document'}
          </button>
        </div>

        {/* Upload Form */}
        {showForm && (
          <form onSubmit={handleUpload} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 animate-fade-in space-y-6">
            <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-4">{isRtl ? 'رفع ملف جديد' : 'Upload New File'}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'العنوان (بالعربية)' : 'Title (AR)'}</label>
                <input required type="text" value={formData.titleAr} onChange={e => setFormData({...formData, titleAr: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white" placeholder="مثال: مكثف الرياضيات" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'العنوان (بالإنجليزية)' : 'Title (EN)'}</label>
                <input required type="text" value={formData.titleEn} onChange={e => setFormData({...formData, titleEn: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white" placeholder="Ex: Math Summary" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'الصف الدراسي' : 'Grade'}</label>
                <select value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
                  <option value="GRADE_12">{isRtl ? 'توجيهي' : 'Grade 12'}</option>
                  <option value="GRADE_11">{isRtl ? 'أول ثانوي' : 'Grade 11'}</option>
                  <option value="GRADE_10">{isRtl ? 'عاشر' : 'Grade 10'}</option>
                  <option value="FOUNDATION">{isRtl ? 'تأسيس' : 'Foundation'}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'المادة' : 'Subject'}</label>
                <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
                  <option value="MATH">{isRtl ? 'رياضيات' : 'Math'}</option>
                  <option value="PHYSICS">{isRtl ? 'فيزياء' : 'Physics'}</option>
                  <option value="CHEMISTRY">{isRtl ? 'كيمياء' : 'Chemistry'}</option>
                  <option value="BIOLOGY">{isRtl ? 'أحياء' : 'Biology'}</option>
                  <option value="ENGLISH">{isRtl ? 'لغة إنجليزية' : 'English'}</option>
                  <option value="ARABIC">{isRtl ? 'لغة عربية' : 'Arabic'}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'نوع الملف' : 'Type'}</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white">
                  <option value="SUMMARY">{isRtl ? 'دوسية / ملخص' : 'Summary'}</option>
                  <option value="WORKSHEET">{isRtl ? 'ورقة عمل' : 'Worksheet'}</option>
                  <option value="EXAM">{isRtl ? 'امتحان سابق' : 'Past Paper'}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-300">{isRtl ? 'حالة التحميل والسعر' : 'Lock & Price'}</label>
                <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5">
                  <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-200 select-none">
                    <input
                      type="checkbox"
                      checked={formData.isLocked}
                      onChange={e => setFormData({ ...formData, isLocked: e.target.checked })}
                      className="w-4 h-4 accent-amber-500 rounded"
                    />
                    <span>{isRtl ? 'قفل الملف (مدفوع)' : 'Lock (Paid)'}</span>
                  </label>
                  {formData.isLocked && (
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: e.target.value })}
                      className="w-28 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white"
                      placeholder={isRtl ? 'السعر (د.أ)' : 'Price (JD)'}
                    />
                  )}
                </div>
              </div>

              <div className="space-y-4 col-span-1 md:col-span-2">
                <div className="flex gap-4 border-b border-slate-800 pb-2">
                  <button type="button" onClick={() => setUploadMethod('FILE')} className={`text-sm font-bold pb-2 border-b-2 transition-colors ${uploadMethod === 'FILE' ? 'border-brand-500 text-brand-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                    {isRtl ? 'رفع ملف PDF' : 'Upload PDF'}
                  </button>
                  <button type="button" onClick={() => setUploadMethod('LINK')} className={`text-sm font-bold pb-2 border-b-2 transition-colors ${uploadMethod === 'LINK' ? 'border-brand-500 text-brand-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
                    {isRtl ? 'رابط خارجي (جوجل درايف)' : 'External Link (Drive)'}
                  </button>
                </div>

                {uploadMethod === 'FILE' ? (
                  <div className="relative">
                    <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files?.[0] || null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <div className="w-full bg-slate-950 border border-slate-800 border-dashed rounded-xl px-4 py-6 text-center flex flex-col items-center justify-center gap-2 text-slate-400">
                      <UploadCloud className="w-8 h-8 mb-2" />
                      {file ? <span className="text-emerald-400 font-bold">{file.name}</span> : <span>{isRtl ? 'اضغط لاختيار ملف (الحد الأقصى 4.5 ميجابايت)' : 'Click to select PDF (max 4.5MB)'}</span>}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <LinkIcon className="h-5 w-5" />
                      </div>
                      <input type="url" value={formData.externalUrl} onChange={e => setFormData({...formData, externalUrl: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-white" placeholder="https://drive.google.com/..." />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800">{isRtl ? 'إلغاء' : 'Cancel'}</button>
              <button type="submit" disabled={isUploading} className="px-6 py-2.5 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-500 flex items-center gap-2 disabled:opacity-50">
                {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle className="w-5 h-5" />}
                {isUploading ? (isRtl ? 'جاري الرفع...' : 'Uploading...') : (isRtl ? 'حفظ ونشر' : 'Save & Publish')}
              </button>
            </div>
          </form>
        )}

        {/* Documents List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>
          ) : documents.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-500">{isRtl ? 'لا يوجد ملفات في المكتبة' : 'No documents in library'}</div>
          ) : (
            documents.map(doc => (
              <div key={doc.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 text-xs font-bold text-slate-300">
                      <Download className="w-3.5 h-3.5 text-brand-400" />
                      {(doc.downloads || 0).toLocaleString(isRtl ? 'ar-EG' : 'en-US')}
                    </span>
                    <button
                      onClick={() => handleToggleLock(doc)}
                      className={`p-2 rounded-lg transition-colors ${doc.isLocked ? 'text-amber-400 bg-amber-500/10 hover:bg-amber-500/20' : 'text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20'}`}
                      title={doc.isLocked ? (isRtl ? 'مقفل — اضغط لفتحه مجاناً' : 'Locked — Click to unlock') : (isRtl ? 'مجاني — اضغط لقفله' : 'Free — Click to lock')}
                    >
                      {doc.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                    </button>
                    <button onClick={() => handleDelete(doc.id)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{isRtl ? doc.titleAr : doc.titleEn}</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-bold mt-3">
                    <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded-md">{doc.grade}</span>
                    <span className="bg-brand-500/10 text-brand-400 px-2 py-1 rounded-md">{doc.subject}</span>
                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md">{doc.type}</span>
                    {doc.isLocked ? (
                      <button
                        type="button"
                        onClick={() => handleEditPrice(doc)}
                        className="bg-amber-500/15 text-amber-400 border border-amber-500/30 px-2 py-1 rounded-md hover:bg-amber-500/25 transition-colors"
                      >
                        🔒 {doc.price || 0} {isRtl ? 'د.أ (تعديل)' : 'JD (Edit)'}
                      </button>
                    ) : (
                      <span className="bg-slate-800 text-emerald-400 px-2 py-1 rounded-md">
                        {isRtl ? 'مجاني' : 'Free'}
                      </span>
                    )}
                  </div>
                </div>
                <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="mt-auto text-center py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl transition-colors">
                  {isRtl ? 'استعراض الملف' : 'View File'}
                </a>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
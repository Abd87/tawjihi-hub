import { Metadata } from 'next';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { FileText, BookOpen } from 'lucide-react';
import Link from 'next/link';
import ClientShareButtons from './ClientShareButtons';
import ClientDownloadButton from './ClientDownloadButton';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { id: string, locale: string } }): Promise<Metadata> {
  const doc = await prisma.libraryDocument.findUnique({ where: { id: params.id } });
  if (!doc) return { title: 'غير موجود | Not Found' };

  const isRtl = params.locale === 'ar';
  const typeText = doc.type === 'SUMMARY' ? 'دوسية' : doc.type === 'WORKSHEET' ? 'ورقة عمل' : 'امتحان';
  const title = isRtl ? `${doc.titleAr} | توجيهي هب` : `${doc.titleEn} | Tawjihi Hub`;
  const description = isRtl 
    ? `حمل الآن ${doc.titleAr} (${typeText}) مجاناً من المكتبة العامة لمنصة توجيهي هب.`
    : `Download ${doc.titleEn} for free from Tawjihi Hub Public Library.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: 'Tawjihi Hub',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    }
  };
}

export default async function DocumentSharePage({ params }: { params: { id: string, locale: string } }) {
  const doc = await prisma.libraryDocument.findUnique({ where: { id: params.id } });
  if (!doc) notFound();

  const isRtl = params.locale === 'ar';
  
  const gradeMap: any = { GRADE_12: 'توجيهي', GRADE_11: 'أول ثانوي', GRADE_10: 'عاشر', FOUNDATION: 'تأسيس' };
  const subjectMap: any = { MATH: 'رياضيات', PHYSICS: 'فيزياء', CHEMISTRY: 'كيمياء', BIOLOGY: 'أحياء', ENGLISH: 'لغة إنجليزية', ARABIC: 'لغة عربية' };
  const typeMap: any = { SUMMARY: 'دوسية', WORKSHEET: 'ورقة عمل', EXAM: 'امتحان' };

  const gradeText = isRtl ? (gradeMap[doc.grade] || doc.grade) : doc.grade;
  const subjectText = isRtl ? (subjectMap[doc.subject] || doc.subject) : doc.subject;
  const typeText = isRtl ? (typeMap[doc.type] || doc.type) : doc.type;

  return (
    <div className="min-h-screen bg-[#020617] pt-24 pb-12 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <Link href={`/${params.locale}/library`} className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
          <BookOpen className="w-4 h-4" />
          <span className="text-sm font-bold">{isRtl ? 'العودة للمكتبة العامة' : 'Back to Library'}</span>
        </Link>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
          
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto mb-6 transform -rotate-6">
            <FileText className="w-10 h-10" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
            {isRtl ? doc.titleAr : doc.titleEn}
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg text-sm font-bold border border-slate-700">{gradeText}</span>
            <span className="bg-brand-500/10 text-brand-400 px-3 py-1.5 rounded-lg text-sm font-bold border border-brand-500/20">{subjectText}</span>
            <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-lg text-sm font-bold border border-emerald-500/20">{typeText}</span>
          </div>

          <p className="text-slate-400 mb-8 max-w-lg mx-auto leading-relaxed">
            {isRtl 
              ? `يمكنك الآن تحميل (${doc.titleAr}) مجاناً والمشاركة مع زملائك لتعم الفائدة.`
              : `You can now download (${doc.titleEn}) for free and share it with your classmates.`}
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-4">
            <ClientDownloadButton
              docId={doc.id}
              fileUrl={doc.isLocked ? '' : doc.fileUrl}
              title={isRtl ? doc.titleAr : doc.titleEn}
              initialDownloads={doc.downloads || 0}
              isLocked={doc.isLocked}
              price={doc.price || 0}
              isRtl={isRtl}
            />
            
            <ClientShareButtons 
              docId={doc.id} 
              title={isRtl ? doc.titleAr : doc.titleEn} 
              isRtl={isRtl} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

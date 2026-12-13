import { Metadata } from 'next';
import { ReactNode } from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isRtl = locale === 'ar';
  return {
    title: isRtl
      ? 'المكتبة العامة | دوسيات وأوراق عمل وامتحانات التوجيهي وBTEC مجاناً'
      : 'Public Library | Free Tawjihi & BTEC Summaries, Worksheets & Past Papers',
    description: isRtl
      ? 'حمّل أحدث الدوسيات وأوراق العمل والامتحانات الوزارية لطلاب التوجيهي الأكاديمي وBTEC في الأردن (الصف الحادي عشر والثاني عشر).'
      : 'Download the latest summaries, worksheets, and Ministry past papers for Academic and BTEC Tawjihi students in Jordan.',
    keywords: isRtl
      ? ['دوسيات توجيهي', 'المكتبة العامة توجيهي هب', 'أوراق عمل BTEC', 'امتحانات وزارية توجيهي', 'Jordan High Note ملخص']
      : ['Tawjihi summaries', 'BTEC worksheets Jordan', 'Tawjihi past papers', 'Jordan High Note summary'],
  };
}

export default function LibraryLayout({ children }: { children: ReactNode }) {
  return children;
}

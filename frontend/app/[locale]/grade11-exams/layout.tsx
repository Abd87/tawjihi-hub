import { Metadata } from 'next';
import { ReactNode } from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isRtl = locale === 'ar';
  return {
    title: isRtl
      ? 'امتحانات الصف الحادي عشر مجاناً | إنجليزي BTEC والأكاديمي الأردن'
      : 'Free Grade 11 Exams | BTEC & Academic English Jordan',
    description: isRtl
      ? 'تدرّب على امتحانات اللغة الإنجليزية للصف الحادي عشر (BTEC والأكاديمي) في الأردن وفق منهاج Jordan High Note مع ترجمة فورية بالماوس.'
      : 'Practice Grade 11 English exams for BTEC and Academic students in Jordan with instant hover translation.',
    keywords: isRtl
      ? ['امتحانات BTEC الأردن', 'شرح انجليزي BTEC', 'Jordan High Note 11', 'امتحان انجليزي أول ثانوي', 'توجيهي 2009 2010']
      : ['BTEC Jordan exams', 'Grade 11 English Jordan', 'Jordan High Note 11', 'BTEC English practice'],
  };
}

export default function Grade11ExamsLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const isRtl = locale === 'ar';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: isRtl ? 'امتحانات الصف الحادي عشر إنجليزي BTEC والأكاديمي' : 'Grade 11 BTEC & Academic English Exams',
    description: isRtl
      ? 'بنك امتحانات تفاعلي مجاني لطلاب الصف الحادي عشر في الأردن وفق منهاج Jordan High Note.'
      : 'Free interactive Grade 11 English practice exams in Jordan.',
    provider: {
      '@type': 'Organization',
      name: 'Tawjihi Hub',
      url: 'https://tawjihihub.com',
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

import { Metadata } from 'next';
import { ReactNode } from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const isRtl = locale === 'ar';
  return {
    title: isRtl
      ? 'حاسبة معدل التوجيهي الأردني وBTEC | احسب معدلك بدقة'
      : 'Tawjihi & BTEC GPA Calculator Jordan',
    description: isRtl
      ? 'احسب معدلك التراكمي لنظام التوجيهي الأكاديمي ومسار BTEC المهني (30% مواد مشتركة و70% تخصص) في الأردن بسهولة ودقة.'
      : 'Accurately calculate your Jordan Academic Tawjihi and BTEC (30% core / 70% specialist) GPA.',
    keywords: isRtl
      ? ['حاسبة معدل التوجيهي', 'حاسبة معدل BTEC الأردن', 'طريقة حساب معدل بيتيك', 'توجيهي الأردن']
      : ['Tawjihi GPA calculator', 'BTEC GPA calculator Jordan'],
  };
}

export default function CalculatorLayout({ children }: { children: ReactNode }) {
  return children;
}

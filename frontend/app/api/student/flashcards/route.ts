import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export interface FlashcardItem {
  id: string;
  front: string;
  hint?: string;
  backAr: string;
  example?: string;
}

export interface FlashcardDeck {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'HIGH_NOTE_12' | 'BTEC';
  cards: FlashcardItem[];
}

const HIGH_NOTE_12_DECKS: FlashcardDeck[] = [
  {
    id: 'hn12-u1-expressions',
    titleAr: 'High Note 12: التعبيرات الثابتة (Fixed Expressions)',
    titleEn: 'High Note 12: Unit 1 Fixed Expressions',
    category: 'HIGH_NOTE_12',
    cards: [
      { id: 'fe1', front: 'what makes someone tick', hint: 'Expression', backAr: 'ما يحفّز الشخص / ما يدفعه للتصرف بطريقة معينة', example: 'Psychologists study what makes us tick.' },
      { id: 'fe2', front: 'be wild about', hint: 'Expression', backAr: 'مولع بـ / شغوف جداً بـ', example: 'I am wild about solving difficult puzzles.' },
      { id: 'fe3', front: 'get a kick out of', hint: 'Expression', backAr: 'يستمتع بـ / يجد متعة كبيرة في', example: 'I really get a kick out of mystery stories.' },
      { id: 'fe4', front: 'set great store by', hint: 'Expression', backAr: 'يُولي أهمية كبيرة لـ / يقدّر عالياً', example: 'She sets great store by good table manners.' },
      { id: 'fe5', front: 'be in line with', hint: 'Expression', backAr: 'يتماشى مع / يتوافق مع', example: 'The strategy is in line with our core values.' },
      { id: 'fe6', front: 'plump for', hint: 'Expression', backAr: 'يختار (بعد تفكير)', example: 'Would you plump for a day out or a day in bed?' },
      { id: 'fe7', front: 'say a lot about', hint: 'Expression', backAr: 'يعكس الكثير عن شخصيتنا', example: 'Your results say a lot about your hard work.' },
      { id: 'fe8', front: 'not be that into', hint: 'Expression', backAr: 'غير مهتم كثيراً بـ', example: "I'm just not that into cooking." },
      { id: 'fe9', front: 'click with', hint: 'Expression', backAr: 'ينسجم مع / يتآلف بسرعة مع', example: 'I clicked with her straightaway.' },
    ],
  },
  {
    id: 'hn12-u1-personality',
    titleAr: 'High Note 12: الصفات المركبة ومصطلحات الشخصية',
    titleEn: 'High Note 12: Compound Adjectives & Personality Idioms',
    category: 'HIGH_NOTE_12',
    cards: [
      { id: 'pa1', front: 'absent-minded', hint: 'Compound Adjective', backAr: 'شارد الذهن / كثير النسيان', example: "I'm so absent-minded I forgot my glasses." },
      { id: 'pa2', front: 'forward-looking', hint: 'Compound Adjective', backAr: 'متطلع للمستقبل / تقدمي', example: 'This business needs a forward-looking approach.' },
      { id: 'pa3', front: 'tight-fisted', hint: 'Compound Adjective', backAr: 'بخيل / غير راغب في الإنفاق', example: 'He always avoids paying his share; he is tight-fisted.' },
      { id: 'pa4', front: 'thin-skinned', hint: 'Compound Adjective', backAr: 'حساس جداً / سريع التأثر بالانتقاد', example: "Be careful; she's really thin-skinned." },
      { id: 'pa5', front: 'laid-back', hint: 'Compound Adjective', backAr: 'مسترخٍ / هادئ الأعصاب', example: "She's too laid-back about her work." },
      { id: 'pa6', front: 'a dark horse', hint: 'Personality Idiom', backAr: 'شخص يخفي قدراته ويفاجئ الآخرين', example: 'Nobody knew she could sing—she is a dark horse.' },
      { id: 'pa7', front: 'a go-getter', hint: 'Personality Idiom', backAr: 'شخص طموح ومجتهد', example: 'A real go-getter never gives up easily.' },
      { id: 'pa8', front: 'a smart cookie', hint: 'Personality Idiom', backAr: 'شخص ذكي وفطن', example: 'She solved the problem in seconds—a smart cookie!' },
      { id: 'pa9', front: 'a cold fish', hint: 'Personality Idiom', backAr: 'شخص بارد المشاعر', example: 'He rarely shows emotion; people think he is a cold fish.' },
      { id: 'pa10', front: 'resilient', hint: 'Opinion Adjective', backAr: 'مرن / صامد / سريع التعافي', example: 'Children are often remarkably resilient.' },
    ],
  },
];

export async function GET() {
  try {
    const decks: FlashcardDeck[] = [...HIGH_NOTE_12_DECKS];

    const vocabPath = path.join(process.cwd(), 'data', 'vocab.json');
    if (fs.existsSync(vocabPath)) {
      const raw = JSON.parse(fs.readFileSync(vocabPath, 'utf-8'));
      if (Array.isArray(raw) && raw.length > 0) {
        const btecCards: FlashcardItem[] = raw.slice(0, 15).map((item: any, idx: number) => ({
          id: `btec-${idx}`,
          front: item.word || item.term || item.en || '',
          hint: 'BTEC Terminology',
          backAr: item.meaning || item.ar || item.translation || '',
          example: item.example || undefined,
        })).filter((c) => c.front && c.backAr);

        if (btecCards.length > 0) {
          decks.push({
            id: 'btec-core-terms',
            titleAr: 'مصطلحات مسار BTEC الأساسية',
            titleEn: 'BTEC Core Terminology',
            category: 'BTEC',
            cards: btecCards,
          });
        }
      }
    }

    return NextResponse.json({ decks });
  } catch (error) {
    console.error('Flashcards GET error:', error);
    return NextResponse.json({ decks: HIGH_NOTE_12_DECKS });
  }
}

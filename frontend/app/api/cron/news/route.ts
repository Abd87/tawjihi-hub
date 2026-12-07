import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import * as cheerio from 'cheerio';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

const TAWJIHI_KEYWORDS = [
  'توجيهي',
  'التوجيهي',
  'الثانوية العامة',
  'التربية',
  'امتحان',
  'نتائج',
  'جدول',
  'منهاج',
  'مناهج',
  'طلبة',
  'الطلبة',
  'المدارس',
  'التسجيل',
];

const BTEC_KEYWORDS = [
  'btec',
  'بتيك',
  'بيتك',
  'البيتيك',
  'التعليم المهني',
  'التقني',
  'pearson',
  'بيرسون',
  'المهني والتقني',
];

function isRelevantNews(title: string, text: string, requireBtec = false): boolean {
  const combined = `${title} ${text}`.toLowerCase();
  const hasBtec = BTEC_KEYWORDS.some((kw) => combined.includes(kw));
  if (requireBtec) return hasBtec;
  const hasTawjihi = TAWJIHI_KEYWORDS.some((kw) => combined.includes(kw));
  return hasBtec || hasTawjihi;
}

function makeSlug(prefix: string, link: string): string {
  const hash = crypto.createHash('sha1').update(link).digest('hex').slice(0, 12);
  return `${prefix}-${hash}`;
}

async function authorizeCronOrAdmin(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const cronSecret = process.env.CRON_SECRET;

  // 1. Allow Vercel Cron with CRON_SECRET
  if (cronSecret && bearerToken === cronSecret) {
    const masterAdmin = await prisma.user.findFirst({
      where: { OR: [{ isMasterAdmin: true }, { role: 'ADMIN' }] },
      select: { id: true },
    });
    return masterAdmin;
  }

  // 2. Allow logged-in Admin from dashboard
  const cookieToken = request.cookies.get('token')?.value;
  const jwtToken = bearerToken || cookieToken;
  if (jwtToken && process.env.JWT_SECRET) {
    try {
      const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET) as any;
      if (decoded?.userId) {
        const user = await prisma.user.findUnique({
          where: { id: decoded.userId },
          select: { id: true, role: true, isMasterAdmin: true },
        });
        if (user && (user.isMasterAdmin || user.role === 'ADMIN')) {
          return user;
        }
      }
    } catch {
      return null;
    }
  }

  // 3. Fallback when CRON_SECRET is not configured at all
  if (!cronSecret) {
    const masterAdmin = await prisma.user.findFirst({
      where: { OR: [{ isMasterAdmin: true }, { role: 'ADMIN' }] },
      select: { id: true },
    });
    return masterAdmin;
  }

  return null;
}

async function fetchRssXml(url: string): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TawjihiHubNewsBot/2.0)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.text();
  } catch {
    clearTimeout(timer);
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const admin = await authorizeCronOrAdmin(request);
    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin session or valid Cron secret required' },
        { status: 401 }
      );
    }

    let createdCount = 0;
    let skippedCount = 0;
    const sourceStats = { moe: 0, tawjihi: 0, btec: 0 };
    const articlesToCreate: any[] = [];

    // 1. MOE Jordan Official RSS
    const moeXml = await fetchRssXml('https://moe.gov.jo/rss.xml');
    if (moeXml) {
      const $ = cheerio.load(moeXml, { xmlMode: true });
      $('item')
        .slice(0, 12)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          let imageSrc = $$('img').first().attr('src');
          if (imageSrc && !imageSrc.startsWith('http')) {
            imageSrc = `https://moe.gov.jo${imageSrc.startsWith('/') ? '' : '/'}${imageSrc}`;
          }

          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText)) return;

          const excerptAr = rawText ? rawText.slice(0, 160) + '...' : titleAr;
          const slug = makeSlug('moe-news', link);
          const contentAr = `
            <h2>${titleAr}</h2>
            ${descriptionHtml || `<p>${excerptAr}</p>`}
            <div style="margin-top: 24px; padding: 14px; background-color: rgba(59,130,246,0.08); border-radius: 10px; border-right: 4px solid #3b82f6;">
              <p style="margin: 0; font-size: 0.875rem; color: #94a3b8;">
                المصدر الرسمي: <a href="${link}" target="_blank" rel="noopener noreferrer" style="color: #60a5fa;">وزارة التربية والتعليم الأردنية (MOE)</a>
              </p>
            </div>
          `;

          articlesToCreate.push({
            category: 'moe',
            slug,
            titleAr,
            titleEn: 'MOE Jordan — Tawjihi & Education Update',
            contentAr,
            contentEn: `<p>Official Ministry of Education Jordan update: <a href="${link}" target="_blank" rel="noopener noreferrer">${titleAr}</a></p>`,
            excerptAr,
            excerptEn: 'Official update from Jordan Ministry of Education.',
            keywords: 'وزارة التربية والتعليم, أخبار التوجيهي, MOE Jordan, تعليم',
            coverImage: imageSrc || 'https://moe.gov.jo/sites/default/files/logo_1_2.png',
          });
        });
    }

    // 2. Google News Jordan — Tawjihi
    const tawjihiQuery = encodeURIComponent('التوجيهي الأردن OR امتحان الثانوية العامة الأردن');
    const tawjihiXml = await fetchRssXml(
      `https://news.google.com/rss/search?q=${tawjihiQuery}&hl=ar&gl=JO&ceid=JO:ar`
    );
    if (tawjihiXml) {
      const $ = cheerio.load(tawjihiXml, { xmlMode: true });
      $('item')
        .slice(0, 8)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const sourceName = $(el).find('source').text().trim() || 'أخبار الأردن';
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText)) return;

          const excerptAr = `${titleAr} — المصدر: ${sourceName}`.slice(0, 170);
          const slug = makeSlug('tawjihi-news', link);
          const contentAr = `
            <h2>${titleAr}</h2>
            <p>${rawText || titleAr}</p>
            <div style="margin-top: 24px; padding: 14px; background-color: rgba(234,88,12,0.08); border-radius: 10px; border-right: 4px solid #ea580c;">
              <p style="margin: 0; font-size: 0.875rem; color: #94a3b8;">
                المصدر: <a href="${link}" target="_blank" rel="noopener noreferrer" style="color: #fb923c;">${sourceName} — اقرأ الخبر كاملاً</a>
              </p>
            </div>
          `;

          articlesToCreate.push({
            category: 'tawjihi',
            slug,
            titleAr,
            titleEn: 'Jordan Tawjihi News Update',
            contentAr,
            contentEn: `<p>Tawjihi Jordan news update (${sourceName}): <a href="${link}" target="_blank" rel="noopener noreferrer">${titleAr}</a></p>`,
            excerptAr,
            excerptEn: `Tawjihi Jordan update from ${sourceName}.`,
            keywords: 'أخبار التوجيهي, توجيهي الأردن, الثانوية العامة, توجيهي هب',
            coverImage: null,
          });
        });
    }

    // 3. Google News Jordan — BTEC
    const btecQuery = encodeURIComponent('BTEC الأردن OR التعليم المهني BTEC OR بتيك الأردن');
    const btecXml = await fetchRssXml(
      `https://news.google.com/rss/search?q=${btecQuery}&hl=ar&gl=JO&ceid=JO:ar`
    );
    if (btecXml) {
      const $ = cheerio.load(btecXml, { xmlMode: true });
      $('item')
        .slice(0, 8)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const sourceName = $(el).find('source').text().trim() || 'أخبار BTEC الأردن';
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText, true)) return;

          const excerptAr = `${titleAr} — المصدر: ${sourceName}`.slice(0, 170);
          const slug = makeSlug('btec-news', link);
          const contentAr = `
            <h2>${titleAr}</h2>
            <p>${rawText || titleAr}</p>
            <div style="margin-top: 24px; padding: 14px; background-color: rgba(16,185,129,0.08); border-radius: 10px; border-right: 4px solid #10b981;">
              <p style="margin: 0; font-size: 0.875rem; color: #94a3b8;">
                أخبار مسار BTEC المهني — المصدر: <a href="${link}" target="_blank" rel="noopener noreferrer" style="color: #34d399;">${sourceName}</a>
              </p>
            </div>
          `;

          articlesToCreate.push({
            category: 'btec',
            slug,
            titleAr,
            titleEn: 'Jordan BTEC Vocational News Update',
            contentAr,
            contentEn: `<p>BTEC Jordan update (${sourceName}): <a href="${link}" target="_blank" rel="noopener noreferrer">${titleAr}</a></p>`,
            excerptAr,
            excerptEn: `BTEC Jordan vocational update from ${sourceName}.`,
            keywords: 'BTEC الأردن, التعليم المهني, بتيك, Pearson BTEC, توجيهي هب',
            coverImage: null,
          });
        });
    }

    for (const article of articlesToCreate) {
      const exists = await prisma.blogPost.findFirst({
        where: {
          OR: [{ slug: article.slug }, { titleAr: article.titleAr }],
        },
        select: { id: true },
      });

      if (!exists) {
        await prisma.blogPost.create({
          data: {
            slug: article.slug,
            titleAr: article.titleAr,
            titleEn: article.titleEn,
            contentAr: article.contentAr,
            contentEn: article.contentEn,
            excerptAr: article.excerptAr,
            excerptEn: article.excerptEn,
            keywords: article.keywords,
            coverImage: article.coverImage,
            authorId: admin.id,
            published: true,
          },
        });
        createdCount++;
        if (article.category === 'moe') sourceStats.moe++;
        if (article.category === 'tawjihi') sourceStats.tawjihi++;
        if (article.category === 'btec') sourceStats.btec++;
      } else {
        skippedCount++;
      }
    }

    return NextResponse.json({
      success: true,
      createdCount,
      skippedCount,
      sources: sourceStats,
      messageAr:
        createdCount > 0
          ? `تم جلب ${createdCount} خبر جديد متعلق بالتوجيهي وBTEC (وزارة التربية: ${sourceStats.moe}، التوجيهي: ${sourceStats.tawjihi}، BTEC: ${sourceStats.btec}).`
          : `الروبوت فحص جميع المصادر (${skippedCount} خبر موجود مسبقاً ولا توجد أخبار جديدة إضافية الآن).`,
      message: `Fetched ${createdCount} new Tawjihi & BTEC articles (MOE: ${sourceStats.moe}, Tawjihi: ${sourceStats.tawjihi}, BTEC: ${sourceStats.btec}).`,
    });
  } catch (error: any) {
    console.error('Cron job error:', error);
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}

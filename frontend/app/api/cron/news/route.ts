import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import * as cheerio from 'cheerio';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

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

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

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

async function fetchWithTimeout(url: string, options: RequestInit = {}, ms = 5000): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timer);
    return res;
  } catch {
    clearTimeout(timer);
    return null;
  }
}

async function resolveGoogleNewsUrl(gnewsUrl: string): Promise<string> {
  try {
    const res = await fetchWithTimeout(
      gnewsUrl,
      { headers: { 'User-Agent': USER_AGENT }, redirect: 'follow' },
      4500
    );
    if (!res) return gnewsUrl;
    if (!res.url.includes('news.google.com')) return res.url;

    const html = await res.text();
    const $ = cheerio.load(html);
    const dataP = $('c-wiz[data-p]').first().attr('data-p');
    if (dataP) {
      const obj = JSON.parse(dataP.replace('%.@.', '["garturlreq",'));
      const payload = [
        [['Fbv4je', JSON.stringify([...obj.slice(0, -6), ...obj.slice(-2)]), null, 'generic']],
      ];
      const batchRes = await fetchWithTimeout(
        'https://news.google.com/_/DotsSplashUi/data/batchexecute',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'User-Agent': USER_AGENT,
          },
          body: 'f.req=' + encodeURIComponent(JSON.stringify(payload)),
        },
        4500
      );
      if (batchRes) {
        const text = await batchRes.text();
        const match = text.match(/https?:\/\/[^"\\]+/);
        if (match) return match[0];
      }
    }
    return res.url;
  } catch {
    return gnewsUrl;
  }
}

async function scrapeFullArticle(targetUrl: string): Promise<{
  realUrl: string;
  image: string | null;
  paragraphs: string[];
  description: string;
}> {
  const realUrl = targetUrl.includes('news.google.com')
    ? await resolveGoogleNewsUrl(targetUrl)
    : targetUrl;

  const res = await fetchWithTimeout(
    realUrl,
    {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      redirect: 'follow',
    },
    5000
  );

  if (!res || !res.ok) {
    return { realUrl, image: null, paragraphs: [], description: '' };
  }

  try {
    const html = await res.text();
    const $ = cheerio.load(html);

    let image =
      $('meta[property="og:image"]').attr('content') ||
      $('meta[name="twitter:image"]').attr('content') ||
      $('article img').first().attr('src') ||
      null;

    if (image && !image.startsWith('http')) {
      try {
        image = new URL(image, realUrl).href;
      } catch {
        image = null;
      }
    }

    const description = (
      $('meta[property="og:description"]').attr('content') ||
      $('meta[name="description"]').attr('content') ||
      ''
    )
      .replace(/\s+/g, ' ')
      .trim();

    // Remove noise containers before extracting paragraphs
    $('script, style, nav, footer, header, aside, .sidebar, .comments, .related-posts').remove();

    const rawParagraphs = $(
      'article p, .article-body p, .article-content p, .entry-content p, .post-content p, .news-details p, main p, p'
    )
      .map((_, el) => $(el).text().replace(/\s+/g, ' ').trim())
      .get()
      .filter((txt) => txt.length >= 35 && !txt.includes('©') && !txt.includes('جميع الحقوق محفوظة'));

    // Deduplicate paragraphs while preserving order
    const seen = new Set<string>();
    const paragraphs: string[] = [];
    for (const p of rawParagraphs) {
      if (!seen.has(p)) {
        seen.add(p);
        paragraphs.push(p);
        if (paragraphs.length >= 12) break;
      }
    }

    return { realUrl, image, paragraphs, description };
  } catch {
    return { realUrl, image: null, paragraphs: [], description: '' };
  }
}

async function authorizeCronOrAdmin(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && bearerToken === cronSecret) {
    return prisma.user.findFirst({
      where: { OR: [{ isMasterAdmin: true }, { role: 'ADMIN' }] },
      select: { id: true },
    });
  }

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

  if (!cronSecret) {
    return prisma.user.findFirst({
      where: { OR: [{ isMasterAdmin: true }, { role: 'ADMIN' }] },
      select: { id: true },
    });
  }

  return null;
}

async function fetchRssXml(url: string): Promise<string | null> {
  const res = await fetchWithTimeout(
    url,
    {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TawjihiHubNewsBot/2.0)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
    },
    6500
  );
  if (!res || !res.ok) return null;
  return await res.text();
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
    let updatedCount = 0;
    let skippedCount = 0;
    const sourceStats = { moe: 0, tawjihi: 0, btec: 0 };

    type RawCandidate = {
      category: 'moe' | 'tawjihi' | 'btec';
      slug: string;
      titleAr: string;
      titleEn: string;
      link: string;
      sourceName: string;
      rssHtml: string;
      rssImage: string | null;
      keywords: string;
      accentColor: string;
      badgeLabel: string;
    };

    const candidates: RawCandidate[] = [];

    // 1. MOE Jordan Official RSS
    const moeXml = await fetchRssXml('https://moe.gov.jo/rss.xml');
    if (moeXml) {
      const $ = cheerio.load(moeXml, { xmlMode: true });
      $('item')
        .slice(0, 8)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          let imageSrc = $$('img').first().attr('src') || null;
          if (imageSrc && !imageSrc.startsWith('http')) {
            imageSrc = `https://moe.gov.jo${imageSrc.startsWith('/') ? '' : '/'}${imageSrc}`;
          }
          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText)) return;

          candidates.push({
            category: 'moe',
            slug: makeSlug('moe-news', link),
            titleAr,
            titleEn: 'MOE Jordan — Tawjihi & Education Update',
            link,
            sourceName: 'وزارة التربية والتعليم الأردنية (MOE)',
            rssHtml: descriptionHtml,
            rssImage: imageSrc,
            keywords: 'وزارة التربية والتعليم, أخبار التوجيهي, MOE Jordan, تعليم',
            accentColor: '#3b82f6',
            badgeLabel: 'المصدر الرسمي',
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
        .slice(0, 5)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const sourceName = $(el).find('source').text().trim() || 'أخبار الأردن';
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText)) return;

          candidates.push({
            category: 'tawjihi',
            slug: makeSlug('tawjihi-news', link),
            titleAr,
            titleEn: 'Jordan Tawjihi News Update',
            link,
            sourceName,
            rssHtml: '',
            rssImage: null,
            keywords: 'أخبار التوجيهي, توجيهي الأردن, الثانوية العامة, توجيهي هب',
            accentColor: '#ea580c',
            badgeLabel: 'أخبار التوجيهي',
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
        .slice(0, 5)
        .each((_, el) => {
          const titleAr = $(el).find('title').text().trim();
          const link = $(el).find('link').text().trim();
          const sourceName = $(el).find('source').text().trim() || 'أخبار BTEC الأردن';
          const descriptionHtml = $(el).find('description').text().trim();
          if (!titleAr || !link) return;

          const $$ = cheerio.load(descriptionHtml);
          const rawText = ($$('body').text() || $$('*').text()).replace(/\s+/g, ' ').trim();
          if (!isRelevantNews(titleAr, rawText, true)) return;

          candidates.push({
            category: 'btec',
            slug: makeSlug('btec-news', link),
            titleAr,
            titleEn: 'Jordan BTEC Vocational News Update',
            link,
            sourceName,
            rssHtml: '',
            rssImage: null,
            keywords: 'BTEC الأردن, التعليم المهني, بتيك, Pearson BTEC, توجيهي هب',
            accentColor: '#10b981',
            badgeLabel: 'أخبار مسار BTEC',
          });
        });
    }

    // Scrape full text & cover image in parallel for all candidates
    const scrapedResults = await Promise.all(
      candidates.map(async (c) => {
        const scraped = await scrapeFullArticle(c.link);
        return { candidate: c, scraped };
      })
    );

    for (const { candidate, scraped } of scrapedResults) {
      const bodyHtml =
        scraped.paragraphs.length > 0
          ? scraped.paragraphs.map((p) => `<p>${p}</p>`).join('\n')
          : candidate.rssHtml
            ? candidate.rssHtml
            : `<p>${scraped.description || candidate.titleAr}</p>`;

      const fullTextForExcerpt =
        scraped.paragraphs[0] || scraped.description || candidate.titleAr;
      const excerptAr =
        fullTextForExcerpt.length > 170
          ? fullTextForExcerpt.slice(0, 170) + '...'
          : fullTextForExcerpt;

      const coverImage = scraped.image || candidate.rssImage || '/og-image.webp';
      const sourceHref = scraped.realUrl || candidate.link;

      const contentAr = `
        <h2>${candidate.titleAr}</h2>
        ${bodyHtml}
        <div style="margin-top: 24px; padding: 14px; background-color: rgba(255,255,255,0.04); border-radius: 10px; border-right: 4px solid ${candidate.accentColor};">
          <p style="margin: 0; font-size: 0.875rem; color: #94a3b8;">
            ${candidate.badgeLabel} — المصدر: <a href="${sourceHref}" target="_blank" rel="noopener noreferrer" style="color: ${candidate.accentColor};">${candidate.sourceName}</a>
          </p>
        </div>
      `;

      const existing = await prisma.blogPost.findFirst({
        where: {
          OR: [{ slug: candidate.slug }, { titleAr: candidate.titleAr }],
        },
        select: { id: true, coverImage: true, contentAr: true },
      });

      if (!existing) {
        await prisma.blogPost.create({
          data: {
            slug: candidate.slug,
            titleAr: candidate.titleAr,
            titleEn: candidate.titleEn,
            contentAr,
            contentEn: `<p>${scraped.description || candidate.titleAr}</p><p><a href="${sourceHref}" target="_blank" rel="noopener noreferrer">Read full source (${candidate.sourceName})</a></p>`,
            excerptAr,
            excerptEn: `${candidate.sourceName} — ${candidate.titleEn}`,
            keywords: candidate.keywords,
            coverImage,
            authorId: admin.id,
            published: true,
          },
        });
        createdCount++;
        sourceStats[candidate.category]++;
      } else if (!existing.coverImage || existing.contentAr.length < 550) {
        // Enrich previously imported headline-only posts with full content & image
        await prisma.blogPost.update({
          where: { id: existing.id },
          data: {
            contentAr,
            excerptAr,
            coverImage,
          },
        });
        updatedCount++;
      } else {
        skippedCount++;
      }
    }

    return NextResponse.json({
      success: true,
      createdCount,
      updatedCount,
      skippedCount,
      sources: sourceStats,
      messageAr:
        createdCount > 0 || updatedCount > 0
          ? `تم جلب ${createdCount} خبر جديد وتحديث ${updatedCount} خبر بالمحتوى الكامل والصور (وزارة التربية: ${sourceStats.moe}، التوجيهي: ${sourceStats.tawjihi}، BTEC: ${sourceStats.btec}).`
          : `جميع الأخبار محدثة بالفعل بالمحتوى الكامل والصور (${skippedCount} خبر).`,
      message: `Fetched ${createdCount} new and enriched ${updatedCount} existing articles with full content and cover images.`,
    });
  } catch (error: any) {
    console.error('Cron job error:', error);
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}

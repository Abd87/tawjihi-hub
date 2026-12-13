import { MetadataRoute } from 'next';
import { subjectsData } from './[locale]/subjects/curriculumData';
import { ENGLISH_GRAMMAR_TOPICS } from './[locale]/english/grammarData';
import prisma from '@/lib/prisma';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://tawjihihub.com';

  const staticRoutes = [
    '',
    '/english',
    '/btec',
    '/btec-guide',
    '/library',
    '/grade11-exams',
    '/subjects',
    '/foundation',
    '/calculator',
    '/blog',
    '/labs',
    '/about',
  ];

  const entries: MetadataRoute.Sitemap = [];

  const createEntry = (
    routePath: string,
    changeFreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' = 'weekly',
    priority: number = 0.8,
    lastModified: Date = new Date()
  ): MetadataRoute.Sitemap[0] => {
    return {
      url: `${baseUrl}/ar${routePath}`,
      lastModified,
      changeFrequency: changeFreq,
      priority,
      alternates: {
        languages: {
          ar: `${baseUrl}/ar${routePath}`,
          en: `${baseUrl}/en${routePath}`,
          'x-default': `${baseUrl}/ar${routePath}`,
        },
      },
    };
  };

  staticRoutes.forEach((route) => {
    const isHome = route === '';
    const isHighPriority = ['/btec', '/btec-guide', '/library', '/grade11-exams', '/subjects'].includes(route);
    entries.push(
      createEntry(route, isHome || route === '/blog' ? 'daily' : 'weekly', isHome ? 1 : isHighPriority ? 0.9 : 0.8)
    );
  });

  subjectsData.forEach((subject) => {
    entries.push(createEntry(`/subjects/${subject.id}`, 'weekly', 0.9));
  });

  ENGLISH_GRAMMAR_TOPICS.forEach((topic) => {
    entries.push(createEntry(`/english/${topic.slug}`, 'weekly', 0.9));
  });

  try {
    const [courses, blogs, libraryDocs] = await Promise.all([
      prisma.course.findMany({
        where: { published: true },
        select: { id: true, updatedAt: true },
      }),
      prisma.blogPost.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.libraryDocument.findMany({
        where: { isPublished: true },
        select: { id: true, updatedAt: true },
      }),
    ]);

    courses.forEach((course) => {
      entries.push(createEntry(`/courses/${course.id}`, 'weekly', 0.85, course.updatedAt || new Date()));
    });

    blogs.forEach((blog) => {
      entries.push(createEntry(`/blog/${blog.slug}`, 'weekly', 0.75, blog.updatedAt || new Date()));
    });

    libraryDocs.forEach((doc) => {
      entries.push(createEntry(`/library/${doc.id}`, 'weekly', 0.8, doc.updatedAt || new Date()));
    });
  } catch (error) {
    console.error('Error fetching dynamic content for sitemap:', error);
  }

  return entries;
}

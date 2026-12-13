import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/admin/',
        '/studio/',
        '/dashboard/',
        '/parent/',
        '/verify/',
        '/reset-password/',
      ],
    },
    sitemap: 'https://tawjihihub.com/sitemap.xml',
  };
}

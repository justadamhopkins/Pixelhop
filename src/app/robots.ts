import { SITE_URL } from '@constants/site';
import { type MetadataRoute } from 'next';
import { ENV } from 'varlock/env';

const robots = (): MetadataRoute.Robots => {
  if (ENV.APP_ENV !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
  };
};

export default robots;

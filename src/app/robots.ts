import { SITE_URL } from '@constants/site';
import { type MetadataRoute } from 'next';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
});

export default robots;

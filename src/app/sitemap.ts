import { SITE_URL } from '@constants/site';
import { type MetadataRoute } from 'next';

const PATHS = ['/', '/work', '/services', '/about', '/contact'];

const sitemap = (): MetadataRoute.Sitemap =>
  PATHS.map(path => ({ url: new URL(path, SITE_URL).toString() }));

export default sitemap;

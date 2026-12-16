import { SITE_URL, SITEMAP_PATHS } from '@constants/site';
import { type MetadataRoute } from 'next';

const sitemap = (): MetadataRoute.Sitemap =>
  SITEMAP_PATHS.map(path => ({ url: new URL(path, SITE_URL).toString() }));

export default sitemap;

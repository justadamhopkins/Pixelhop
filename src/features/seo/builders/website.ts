import { SITE_NAME } from '@constants/site';
import { SCHEMA_ID, toAbsoluteUrl } from '@features/seo/constants';
import { type WebSite } from 'schema-dts';

export const createWebsite = (): WebSite => ({
  '@type': 'WebSite',
  '@id': SCHEMA_ID.WEBSITE,
  name: SITE_NAME,
  url: toAbsoluteUrl('/'),
  inLanguage: 'en-GB',
  publisher: { '@id': SCHEMA_ID.ORGANIZATION },
});

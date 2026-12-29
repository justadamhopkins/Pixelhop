import { type AboutPage, type WithContext } from 'schema-dts';

import { SCHEMA_ID, toAbsoluteUrl } from '@features/seo/constants';

type TAboutPage = {
  name: string;
  description: string;
};

export const createAboutPage = ({
  name,
  description,
}: TAboutPage): WithContext<AboutPage> => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': SCHEMA_ID.ABOUT_PAGE,
  url: toAbsoluteUrl('/about'),
  name,
  description,
  inLanguage: 'en-GB',
  isPartOf: { '@id': SCHEMA_ID.WEBSITE },
  mainEntity: { '@id': SCHEMA_ID.ORGANIZATION },
});

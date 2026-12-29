import { type ProfessionalService } from 'schema-dts';

import {
  FOUNDER_JOB_TITLE,
  FOUNDER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
} from '@constants/site';
import { createServiceDetailsModule } from '@features/page/definitions/services/modules/service-details';
import { SCHEMA_ID, toAbsoluteUrl } from '@features/seo/constants';

export const createOrganization = (): ProfessionalService => ({
  '@type': 'ProfessionalService',
  '@id': SCHEMA_ID.ORGANIZATION,
  name: SITE_NAME,
  url: toAbsoluteUrl('/'),
  description: SITE_DESCRIPTION,
  logo: toAbsoluteUrl('/icons/android-icon-512x512.png'),
  image: toAbsoluteUrl('/og-image.png'),
  founder: {
    '@type': 'Person',
    '@id': SCHEMA_ID.PERSON,
    name: FOUNDER_NAME,
    jobTitle: FOUNDER_JOB_TITLE,
  },
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Buckinghamshire',
    addressCountry: 'GB',
  },
  areaServed: { '@type': 'AdministrativeArea', name: 'Buckinghamshire' },
  priceRange: 'From £1,000',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: createServiceDetailsModule().services.map(
      ({ title, text }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: title, description: text },
      }),
    ),
  },
});

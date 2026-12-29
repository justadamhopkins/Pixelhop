import { type Metadata } from 'next';

import { SITE_NAME, SITE_SHARE_IMAGE } from '@constants/site';

type TPageMetadata = {
  title: string;
  description: string;
  path: string;
};

/**
 * Page metadata with a matching share card. Next replaces `openGraph` per
 * segment rather than merging it, so the shared fields are repeated here.
 */
export const buildPageMetadata = ({
  title,
  description,
  path,
}: TPageMetadata): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    url: path,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [SITE_SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [SITE_SHARE_IMAGE],
  },
});

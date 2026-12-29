import { type Metadata, type Viewport } from 'next';
import { type PropsWithChildren } from 'react';

import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_SHARE_IMAGE,
  SITE_URL,
  THEME_COLOUR,
} from '@constants/site';
import { AppContainer } from '@core/AppContainer';
import { PageWrapper } from '@core/PageWrapper';
import { SkipLink } from '@core/SkipLink';
import { SiteFooter } from '@features/navigation/components/SiteFooter';
import { SiteHeader } from '@features/navigation/components/SiteHeader';
import { FOOTER } from '@features/navigation/definitions/footer';
import { MAIN_NAVIGATION } from '@features/navigation/definitions/main';
import {
  FONT_ARCHIVO,
  FONT_ARCHIVO_BLACK,
  FONT_SPACE_GROTESK,
} from '@styles/fonts';

import '@styles/index.css';

import Providers from './providers';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    url: '/',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_SHARE_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOUR,
};

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html
      lang="en-GB"
      className={`${FONT_ARCHIVO_BLACK.variable} ${FONT_SPACE_GROTESK.variable} ${FONT_ARCHIVO.variable}`}
    >
      <body id="top">
        <Providers>
          <SkipLink />
          <PageWrapper>
            <SiteHeader navigation={MAIN_NAVIGATION} />
            <AppContainer>{children}</AppContainer>
            <SiteFooter footer={FOOTER} />
          </PageWrapper>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;

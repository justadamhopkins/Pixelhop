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
import { type PropsWithChildren } from 'react';

import '@styles/index.css';

import Providers from './providers';

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html
      lang="en"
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

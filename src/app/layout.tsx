import { AppContainer } from '@core/AppContainer';
import { PageWrapper } from '@core/PageWrapper';
import { SkipLink } from '@core/SkipLink';
import { SiteHeader } from '@features/navigation/components/SiteHeader';
import { MAIN_NAVIGATION } from '@features/navigation/definitions/main';
import { FONT_ARCHIVO_BLACK, FONT_SPACE_GROTESK } from '@styles/fonts';
import { type PropsWithChildren } from 'react';

import '@styles/index.css';

import Providers from './providers';

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html
      lang="en"
      className={`${FONT_ARCHIVO_BLACK.variable} ${FONT_SPACE_GROTESK.variable}`}
    >
      <body>
        <Providers>
          <SkipLink />
          <PageWrapper>
            <SiteHeader navigation={MAIN_NAVIGATION} />
            <AppContainer>{children}</AppContainer>
          </PageWrapper>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;

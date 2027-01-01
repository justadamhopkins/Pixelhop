'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';

import { AppContainer } from '@core/AppContainer';
import { PageWrapper } from '@core/PageWrapper';
import { SkipLink } from '@core/SkipLink';
import { ServerErrorHero } from '@features/errors/components/ServerErrorHero';
import { SERVER_ERROR } from '@features/errors/definitions/serverError';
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

interface IGlobalErrorPage {
  error: Error & { digest?: string };
  retry: () => void;
}

const GlobalErrorPage = ({ error, retry }: IGlobalErrorPage) => {
  useEffect(() => {
    // Errors with a digest came from the server, which already reported them
    if (!error.digest) {
      posthog.captureException(error);
    }
  }, [error]);

  return (
    <html
      lang="en-GB"
      className={`${FONT_ARCHIVO_BLACK.variable} ${FONT_SPACE_GROTESK.variable} ${FONT_ARCHIVO.variable}`}
    >
      <body id="top">
        <title>Something broke | Pixelhop</title>
        <SkipLink />
        <PageWrapper>
          <SiteHeader navigation={MAIN_NAVIGATION} />
          <AppContainer>
            <ServerErrorHero
              page={SERVER_ERROR}
              onRetry={retry}
            />
          </AppContainer>
          <SiteFooter footer={FOOTER} />
        </PageWrapper>
      </body>
    </html>
  );
};

export default GlobalErrorPage;

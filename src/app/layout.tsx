import { AppContainer } from '@core/AppContainer';
import { FONT_ARCHIVO_BLACK, FONT_SPACE_GROTESK } from '@styles/fonts';

import '@styles/index.css';

import Providers from './providers';

const RootLayout = ({ children }) => {
  return (
    <html
      lang="en"
      className={`${FONT_ARCHIVO_BLACK.variable} ${FONT_SPACE_GROTESK.variable}`}
    >
      <body>
        <Providers>
          <AppContainer>{children}</AppContainer>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;

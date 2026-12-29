import { type PropsWithChildren } from 'react';

import { MAIN_CONTENT_ID } from '@core/SkipLink';

export const AppContainer = ({ children }: PropsWithChildren) => {
  return (
    <main
      id={MAIN_CONTENT_ID}
      className="flex flex-1 flex-col"
    >
      {children}
    </main>
  );
};

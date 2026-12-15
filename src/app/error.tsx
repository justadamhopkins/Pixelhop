'use client';

import { ServerErrorHero } from '@features/errors/components/ServerErrorHero';
import { SERVER_ERROR } from '@features/errors/definitions/serverError';

interface IErrorPage {
  error: Error & { digest?: string };
  retry: () => void;
}

const ErrorPage = ({ retry }: IErrorPage) => (
  <>
    <title>Something broke | Pixelhop</title>
    <ServerErrorHero
      page={SERVER_ERROR}
      onRetry={retry}
    />
  </>
);

export default ErrorPage;

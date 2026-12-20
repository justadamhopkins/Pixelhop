'use client';

import { ServerErrorHero } from '@features/errors/components/ServerErrorHero';
import { SERVER_ERROR } from '@features/errors/definitions/serverError';
import posthog from 'posthog-js';
import { useEffect } from 'react';

interface IErrorPage {
  error: Error & { digest?: string };
  retry: () => void;
}

const ErrorPage = ({ error, retry }: IErrorPage) => {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    <>
      <title>Something broke | Pixelhop</title>
      <ServerErrorHero
        page={SERVER_ERROR}
        onRetry={retry}
      />
    </>
  );
};

export default ErrorPage;

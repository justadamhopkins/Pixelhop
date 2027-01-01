'use client';

import posthog from 'posthog-js';
import { useEffect } from 'react';

import { ServerErrorHero } from '@features/errors/components/ServerErrorHero';
import { SERVER_ERROR } from '@features/errors/definitions/serverError';

interface IErrorPage {
  error: Error & { digest?: string };
  retry: () => void;
}

const ErrorPage = ({ error, retry }: IErrorPage) => {
  useEffect(() => {
    // Errors with a digest came from the server, which already reported them
    if (!error.digest) {
      posthog.captureException(error);
    }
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

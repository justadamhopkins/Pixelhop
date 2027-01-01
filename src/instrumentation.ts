import { createOnRequestError } from '@posthog/next';
import { ENV } from 'varlock/env';

import { getPostHogServer } from '@libs/posthog-server';

export function register() {
  // Starts the client at boot, so its exception autocapture covers errors
  // thrown before the first request
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    getPostHogServer();
  }
}

// Errors from Server Components, Route Handlers and Server Actions
export const onRequestError = createOnRequestError({
  apiKey: ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
  // Ad blockers only run in the browser, so the server skips the reverse proxy
  host: 'https://eu.i.posthog.com',
});

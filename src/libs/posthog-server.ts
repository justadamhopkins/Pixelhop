import { PostHog } from 'posthog-node';
import { ENV } from 'varlock/env';

import { type TMaybeNull } from '@typings/utils';

let posthogClient: TMaybeNull<PostHog> = null;

export const getPostHogServer = () => {
  if (posthogClient) {
    return posthogClient;
  }

  posthogClient = new PostHog(ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN, {
    // Ad blockers only run in the browser, so the server skips the reverse proxy
    host: 'https://eu.i.posthog.com',
    flushAt: 1,
    flushInterval: 0,
    enableExceptionAutocapture: true,
  });

  return posthogClient;
};

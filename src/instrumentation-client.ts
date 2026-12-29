import posthog from 'posthog-js';
import { ENV } from 'varlock/env';

import { isDevAppEnv } from '@utils/env';

posthog.init(ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN, {
  api_host: ENV.NEXT_PUBLIC_POSTHOG_HOST,
  ui_host: 'https://eu.posthog.com',
  defaults: '2026-08-30',
  capture_exceptions: true,
  debug: isDevAppEnv(),
});

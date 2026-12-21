// @ts-check

import { withPostHogConfig } from '@posthog/nextjs-config';
import { varlockNextConfigPlugin } from '@varlock/nextjs-integration/plugin';
import { ENV } from 'varlock/env';

import svgoConfig from './svgo.config.mts';

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  turbopack: {
    rules: {
      // `*.inline.svg` imports become React components (SVGR + SVGO), so they
      // render inline and can take `currentColor` and a className.
      '*.inline.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              svgoConfig,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

const postHogConfig = withPostHogConfig(nextConfig, {
  personalApiKey: ENV.POSTHOG_API_KEY ?? '',
  projectId: ENV.POSTHOG_PROJECT_ID?.toString(),
  host: ENV.POSTHOG_HOST,
  sourcemaps: {
    enabled: Boolean(ENV.POSTHOG_API_KEY && ENV.POSTHOG_PROJECT_ID),
    deleteAfterUpload: true,
  },
});

export default varlockNextConfigPlugin()(postHogConfig);

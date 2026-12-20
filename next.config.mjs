// @ts-check

import process from 'node:process';
import { URL } from 'node:url';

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
  // Reverse proxy so PostHog requests are not blocked by ad blockers.
  // Resolved lazily so the env is loaded by varlock first.
  async rewrites() {
    const apiHost = new URL(
      process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com',
    ).hostname;
    const assetHost = apiHost.replace(
      '.i.posthog.com',
      '-assets.i.posthog.com',
    );

    return [
      {
        source: '/ingest/static/:path*',
        destination: `https://${assetHost}/static/:path*`,
      },
      {
        source: '/ingest/array/:path*',
        destination: `https://${assetHost}/array/:path*`,
      },
      {
        source: '/ingest/:path*',
        destination: `https://${apiHost}/:path*`,
      },
    ];
  },
  // Required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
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

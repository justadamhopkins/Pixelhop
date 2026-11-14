// @ts-check

import { varlockNextConfigPlugin } from '@varlock/nextjs-integration/plugin';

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

export default varlockNextConfigPlugin()(nextConfig);

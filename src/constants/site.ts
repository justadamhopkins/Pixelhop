import { ENV } from 'varlock/env';

export const SITE_NAME = 'Pixelhop';
export const SITE_URL = ENV.NEXT_PUBLIC_SITE_URL;
export const SITE_DESCRIPTION =
  'An AI-native studio helping businesses launch and rebrand, working directly with you, no layers in between.';

/** Paper surface colour, `--palette-paper` in `src/styles/primitives.css`. */
export const THEME_COLOUR = '#FFFBEF';

export const SITEMAP_PATHS = ['/', '/work', '/services', '/about', '/contact'];

export const SITE_SHARE_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Pixelhop: Your first proper website. Built right.',
};

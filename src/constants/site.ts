import { ENV } from 'varlock/env';

export const SITE_NAME = 'Pixelhop';
export const SITE_URL = ENV.NEXT_PUBLIC_SITE_URL;
export const SITE_TITLE =
  'Pixelhop | Digital design and web development studio';
export const SITE_DESCRIPTION =
  'Pixelhop is an AI-native digital design studio in Buckinghamshire, designing and building websites and applications. Projects start from £1,000.';

/** Paper surface colour, `--palette-paper` in `src/styles/primitives.css`. */
export const THEME_COLOUR = '#FFFBEF';

export const SITE_SHARE_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Pixelhop: Your first proper website. Built right.',
};

export const FOUNDER_NAME = 'Adam Hopkins';
export const FOUNDER_JOB_TITLE = 'Founder';

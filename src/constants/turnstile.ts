import { type TValueOf } from '@typings/utils';

export const TURNSTILE_ACTION = {
  ENQUIRY: 'ENQUIRY',
} as const;

export type TTurnstileAction = TValueOf<typeof TURNSTILE_ACTION>;

// Cloudflare's published always-pass keys, safe to expose. They only work as a pair:
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/
export const TURNSTILE_TEST_KEY = {
  SITE_KEY: '1x00000000000000000000AA',
  SECRET: '1x0000000000000000000000000000000AA',
} as const;

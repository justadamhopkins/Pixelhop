import * as v from 'valibot';
import { ENV } from 'varlock/env';

import {
  TURNSTILE_TEST_KEY,
  type TTurnstileAction,
} from '@constants/turnstile';
import { isProdAppEnv } from '@utils/env';
import { hasArrayGotValues, isString } from '@utils/primitives/boolean';

const SITEVERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const SITEVERIFY_TIMEOUT_IN_MS = 10_000;
const MAX_TOKEN_LENGTH = 2048;
const REJECTED_TOKEN_ERROR_CODES = [
  'missing-input-response',
  'invalid-input-response',
  'timeout-or-duplicate',
];

const SITEVERIFY_RESPONSE_SCHEMA = v.object({
  success: v.boolean(),
  action: v.optional(v.string()),
  hostname: v.optional(v.string()),
  'error-codes': v.optional(v.array(v.string()), []),
});

interface IVerifyTurnstileTokenConfig {
  token: unknown;
  action: TTurnstileAction;
}

const getProductionConfig = () => {
  const secret = ENV.TURNSTILE_SECRET;
  const hostnames = (ENV.TURNSTILE_HOSTNAMES ?? '')
    .split(',')
    .map(hostname => hostname.trim())
    .filter(Boolean);

  if (!secret || !hasArrayGotValues(hostnames)) {
    throw new Error('TURNSTILE_SECRET or TURNSTILE_HOSTNAMES is not set');
  }

  return { secret, hostnames };
};

// Throws on anything a visitor can't cause, so a broken setup is reported rather than silently blocking enquiries.
export const verifyTurnstileToken = async ({
  token,
  action,
}: IVerifyTurnstileTokenConfig) => {
  const production = isProdAppEnv() ? getProductionConfig() : null;

  if (!isString(token) || !token || token.length > MAX_TOKEN_LENGTH) {
    return false;
  }

  const response = await fetch(SITEVERIFY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_IN_MS),
    body: new URLSearchParams({
      secret: production?.secret ?? TURNSTILE_TEST_KEY.SECRET,
      response: token,
    }),
  });

  if (!response.ok) {
    throw new Error(`Turnstile siteverify returned ${response.status}`);
  }

  const result = v.parse(SITEVERIFY_RESPONSE_SCHEMA, await response.json());

  if (!result.success) {
    const errorCodes = result['error-codes'];

    if (errorCodes.every(code => REJECTED_TOKEN_ERROR_CODES.includes(code))) {
      return false;
    }

    throw new Error(`Turnstile siteverify failed: ${errorCodes.join(', ')}`);
  }

  // Test keys return no action and a placeholder hostname
  if (!production) {
    return true;
  }

  if (
    result.action !== action ||
    !result.hostname ||
    !production.hostnames.includes(result.hostname)
  ) {
    throw new Error(
      `Turnstile token mismatch: action ${result.action}, hostname ${result.hostname}`,
    );
  }

  return true;
};

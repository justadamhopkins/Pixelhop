import { Resend } from 'resend';
import { ENV } from 'varlock/env';

import { type TMaybeNull } from '@typings/utils';

let resendClient: TMaybeNull<Resend> = null;

export const getResend = () => {
  if (resendClient) {
    return resendClient;
  }

  resendClient = new Resend(ENV.RESEND_API_KEY);

  return resendClient;
};

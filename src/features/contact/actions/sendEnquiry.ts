'use server';

import { type TFormActionResult } from '@typings/form';

const STUB_DELAY_MS = 1000;

export const sendEnquiry = async (): Promise<TFormActionResult> => {
  await new Promise(resolve => setTimeout(resolve, STUB_DELAY_MS));

  return { success: true };
};

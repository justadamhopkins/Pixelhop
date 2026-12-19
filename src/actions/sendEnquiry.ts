'use server';

import { TURNSTILE_ACTION } from '@constants/turnstile';
import {
  ENQUIRY_SCHEMA,
  type TEnquiryValues,
} from '@features/contact/components/ContactForm/enquirySchema';
import { RESEND_TEMPLATE_ID } from '@services/sendFormEmail';
import { submitFormEmail } from '@services/submitFormEmail';

export const sendEnquiry = async (
  values: TEnquiryValues,
  turnstileToken: unknown,
) =>
  submitFormEmail({
    schema: ENQUIRY_SCHEMA,
    templateId: RESEND_TEMPLATE_ID.ENQUIRY_NOTIFICATION,
    values,
    turnstileAction: TURNSTILE_ACTION.ENQUIRY,
    turnstileToken,
  });

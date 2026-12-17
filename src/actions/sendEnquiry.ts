'use server';

import {
  ENQUIRY_SCHEMA,
  type TEnquiryValues,
} from '@features/contact/components/ContactForm/enquirySchema';
import { RESEND_TEMPLATE_ID } from '@services/sendFormEmail';
import { submitFormEmail } from '@services/submitFormEmail';

export const sendEnquiry = async (values: TEnquiryValues) =>
  submitFormEmail({
    schema: ENQUIRY_SCHEMA,
    templateId: RESEND_TEMPLATE_ID.ENQUIRY_NOTIFICATION,
    values,
  });

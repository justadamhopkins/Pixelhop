import escapeHtml from 'escape-html';
import { objectEntries, objectFromEntries } from 'ts-extras';
import { ENV } from 'varlock/env';

import {
  NEED_ITEMS,
  type TEnquiryValues,
} from '@features/contact/components/ContactForm/enquirySchema';
import { getResend } from '@libs/resend';

export const RESEND_TEMPLATE_ID = {
  ENQUIRY_NOTIFICATION: '7237a403-e200-4a37-bd78-04f2f126c171',
} as const;

const RESEND_TIMEOUT_IN_MS = 10_000;

export type TResendTemplateId =
  (typeof RESEND_TEMPLATE_ID)[keyof typeof RESEND_TEMPLATE_ID];

interface ISendFormEmailConfig {
  templateId: TResendTemplateId;
  values: TEnquiryValues;
}

const toNeedLabel = (need: TEnquiryValues['need']) =>
  NEED_ITEMS.find(item => item.value === need)?.label ?? need;

// Empty values are left out so the template's fallback shows instead
const toTemplateVariables = ({
  name,
  email,
  phone,
  business,
  website,
  need,
  message,
}: TEnquiryValues) =>
  objectFromEntries(
    objectEntries({
      NAME: name,
      SENDER_EMAIL: email,
      PHONE: phone,
      BUSINESS: business,
      WEBSITE: website,
      NEED: toNeedLabel(need),
      MESSAGE: message,
    }).flatMap(([key, value]) =>
      value ? [[key, escapeHtml(value)] as const] : [],
    ),
  );

export const sendFormEmail = async ({
  templateId,
  values,
}: ISendFormEmailConfig) => {
  const { data, error } = await getResend().emails.send(
    {
      to: ENV.ENQUIRY_TO_EMAIL,
      replyTo: values.email,
      template: {
        id: templateId,
        variables: toTemplateVariables(values),
      },
    },
    { signal: AbortSignal.timeout(RESEND_TIMEOUT_IN_MS) },
  );

  if (error) {
    throw new Error(
      `Resend could not send the form email: ${error.name} (${error.statusCode})`,
    );
  }

  return { emailId: data.id };
};

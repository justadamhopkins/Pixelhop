import { objectEntries, objectFromEntries } from 'ts-extras';
import * as v from 'valibot';

import { type TTurnstileAction } from '@constants/turnstile';
import { type TEnquiryValues } from '@features/contact/components/ContactForm/enquirySchema';
import { getPostHogServer } from '@libs/posthog-server';
import { sendFormEmail, type TResendTemplateId } from '@services/sendFormEmail';
import { verifyTurnstileToken } from '@services/verifyTurnstileToken';
import { type TFormActionResult } from '@typings/form';
import { isFailure, makeAsyncSafe } from '@utils/primitives/promise';

interface ISubmitFormEmailConfig {
  schema: v.GenericSchema<TEnquiryValues>;
  templateId: TResendTemplateId;
  values: unknown;
  turnstileAction: TTurnstileAction;
  turnstileToken: unknown;
}

const toFieldErrors = (issues: v.FlatErrors<undefined>['nested']) =>
  objectFromEntries(
    objectEntries(issues ?? {}).flatMap(([field, messages]) =>
      messages ? [[field, messages[0]] as const] : [],
    ),
  );

const reportFailure = async (error: Error, templateId: TResendTemplateId) => {
  const reported = await makeAsyncSafe(() =>
    getPostHogServer().captureExceptionImmediate(error, {
      properties: { templateId },
    }),
  )();

  if (isFailure(reported)) {
    console.error('Form email failure not reported', {
      error,
      reportingError: reported.error,
    });
  }
};

const reportSent = async (emailId: string, templateId: TResendTemplateId) => {
  const reported = await makeAsyncSafe(() =>
    getPostHogServer().captureImmediate({
      event: 'form_email_sent',
      properties: { emailId, templateId, $process_person_profile: false },
    }),
  )();

  if (isFailure(reported)) {
    console.error('Form email success not reported', {
      reportingError: reported.error,
    });
  }
};

export const submitFormEmail = async ({
  schema,
  templateId,
  values,
  turnstileAction,
  turnstileToken,
}: ISubmitFormEmailConfig): Promise<TFormActionResult> => {
  const parsed = v.safeParse(schema, values);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Please check your answers and try again.',
      fieldErrors: toFieldErrors(v.flatten(parsed.issues).nested),
    };
  }

  const verified = await makeAsyncSafe(verifyTurnstileToken)({
    token: turnstileToken,
    action: turnstileAction,
  });

  if (isFailure(verified)) {
    await reportFailure(verified.error, templateId);

    return { success: false };
  }

  if (!verified.result) {
    return { success: false };
  }

  const sent = await makeAsyncSafe(sendFormEmail)({
    templateId,
    values: parsed.output,
  });

  if (isFailure(sent)) {
    await reportFailure(sent.error, templateId);

    return { success: false };
  }

  await reportSent(sent.result.emailId, templateId);

  return { success: true };
};

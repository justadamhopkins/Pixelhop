import { type TTurnstileAction } from '@constants/turnstile';
import { type TEnquiryValues } from '@features/contact/components/ContactForm/enquirySchema';
import { sendFormEmail, type TResendTemplateId } from '@services/sendFormEmail';
import { verifyTurnstileToken } from '@services/verifyTurnstileToken';
import { type TFormActionResult } from '@typings/form';
import { isFailure, makeAsyncSafe } from '@utils/primitives/promise';
import { objectEntries, objectFromEntries } from 'ts-extras';
import * as v from 'valibot';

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
    console.error('Turnstile token not verified', {
      templateId,
      error: verified.error,
    });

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
    console.error('Form email not sent', { templateId, error: sent.error });

    return { success: false };
  }

  return { success: true };
};

import {
  focus,
  type FormStore,
  getDeepErrorEntries,
  setErrors,
  type SubmitHandler,
  type ValidPath,
} from '@formisch/react';
import posthog from 'posthog-js';
import { useState } from 'react';
import { objectEntries } from 'ts-extras';
import type * as v from 'valibot';

import { TURNSTILE_ACTION } from '@constants/turnstile';
import { useTurnstile } from '@hooks/useTurnstile';
import { type TFormActionResult, type TFormFieldPath } from '@typings/form';
import { type TMaybeUndefined } from '@typings/utils';
import { hasArrayGotValues, isNull } from '@utils/primitives/boolean';
import { isFailure, makeAsyncSafe } from '@utils/primitives/promise';

import { type ENQUIRY_SCHEMA, type TEnquiryValues } from './enquirySchema';

const SEND_FAILED_MESSAGE = "Your enquiry didn't send.";

export type TSendEnquiry = (
  values: TEnquiryValues,
  turnstileToken: TMaybeUndefined<string>,
) => Promise<TFormActionResult>;

type TEnquiryForm = FormStore<typeof ENQUIRY_SCHEMA>;

export const useEnquirySubmission = (
  form: TEnquiryForm,
  onSend: TSendEnquiry,
) => {
  const [isSent, setIsSent] = useState(false);
  const { containerRef, getToken, reset, onScriptReady } = useTurnstile(
    TURNSTILE_ACTION.ENQUIRY,
  );

  const summaryItems = getDeepErrorEntries(form).flatMap(({ path, errors }) =>
    hasArrayGotValues(path) ? [{ path, message: errors[0] }] : [],
  );

  const isSummaryShown =
    form.isSubmitted && !form.isSubmitting && hasArrayGotValues(summaryItems);

  const toFieldPath = (path: TFormFieldPath) =>
    path as ValidPath<v.InferInput<typeof ENQUIRY_SCHEMA>, TFormFieldPath>;

  const focusField = (path: TFormFieldPath) =>
    focus(form, { path: toFieldPath(path) });

  const handleSubmit: SubmitHandler<typeof ENQUIRY_SCHEMA> = async values => {
    const sent = await makeAsyncSafe(onSend)(values, getToken());

    reset();

    if (isFailure(sent)) {
      posthog.capture('enquiry_submit_failed', {
        need: values.need,
        reason: 'request_error',
      });
      setErrors(form, { errors: [SEND_FAILED_MESSAGE] });
      return;
    }

    const result = sent.result;

    if (result.success) {
      posthog.capture('enquiry_submitted', {
        need: values.need,
        has_phone: Boolean(values.phone),
        has_website: Boolean(values.website),
      });
      setIsSent(true);
      return;
    }

    posthog.capture('enquiry_submit_failed', {
      need: values.need,
      reason: result.fieldErrors ? 'validation' : 'send_error',
    });

    if (!result.fieldErrors) {
      setErrors(form, { errors: [result.message ?? SEND_FAILED_MESSAGE] });
      return;
    }

    objectEntries(result.fieldErrors).forEach(([field, message]) =>
      setErrors(form, {
        path: toFieldPath([field]),
        errors: message ? [message] : null,
      }),
    );
  };

  return {
    handleSubmit,
    isSending: form.isSubmitting,
    isSendFailed: !isNull(form.errors),
    isSent,
    isSummaryShown,
    summaryItems,
    focusField,
    turnstile: { containerRef, onScriptReady },
  };
};

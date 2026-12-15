import {
  focus,
  type FormStore,
  getDeepErrorEntries,
  getDeepErrorEntry,
  setErrors,
  type SubmitHandler,
  type ValidPath,
} from '@formisch/react';
import { type TFormActionResult, type TFormFieldPath } from '@typings/form';
import { hasArrayGotValues, isNull } from '@utils/primitives/boolean';
import { isFailure, makeAsyncSafe } from '@utils/primitives/promise';
import { useState } from 'react';
import { objectEntries } from 'ts-extras';
import type * as v from 'valibot';

import {
  type ENQUIRY_SCHEMA,
  NEED_FIELD_ID,
  type TEnquiryValues,
} from './enquirySchema';

const SEND_FAILED_MESSAGE = "Your enquiry didn't send.";

type TEnquiryForm = FormStore<typeof ENQUIRY_SCHEMA>;

export const useEnquirySubmission = (
  form: TEnquiryForm,
  onSend: (values: TEnquiryValues) => Promise<TFormActionResult>,
) => {
  const [isSent, setIsSent] = useState(false);

  const summaryItems = getDeepErrorEntries(form).flatMap(({ path, errors }) =>
    hasArrayGotValues(path) ? [{ path, message: errors[0] }] : [],
  );

  const isSummaryShown =
    form.isSubmitted && !form.isSubmitting && hasArrayGotValues(summaryItems);

  const toFieldPath = (path: TFormFieldPath) =>
    path as ValidPath<v.InferInput<typeof ENQUIRY_SCHEMA>, TFormFieldPath>;

  const focusField = (path: TFormFieldPath) => {
    if (path[0] === NEED_FIELD_ID) {
      document
        .getElementById(NEED_FIELD_ID)
        ?.querySelector<HTMLElement>('[role="radio"]')
        ?.focus();
      return;
    }

    focus(form, { path: toFieldPath(path) });
  };

  const handleSubmit: SubmitHandler<typeof ENQUIRY_SCHEMA> = async values => {
    const sent = await makeAsyncSafe(onSend)(values);

    if (isFailure(sent)) {
      setErrors(form, { errors: [SEND_FAILED_MESSAGE] });
      return;
    }

    const result = sent.result;

    if (result.success) {
      setIsSent(true);
      return;
    }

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

    const firstPath = getDeepErrorEntry(form)?.path;

    if (hasArrayGotValues(firstPath)) {
      focusField(firstPath);
    }
  };

  return {
    handleSubmit,
    isSending: form.isSubmitting,
    isSendFailed: !isNull(form.errors),
    isSent,
    isSummaryShown,
    summaryItems,
    focusField,
  };
};

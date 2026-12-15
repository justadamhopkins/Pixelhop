import { type RequiredPath } from '@formisch/react';

import { type TMaybeNull, type TNonEmptyArray } from './utils';

export type TFormFieldPath = RequiredPath;

export type TFieldErrors = TMaybeNull<TNonEmptyArray<string>>;

export type TFormActionResult =
  | { success: true }
  | {
      success: false;
      message?: string;
      fieldErrors?: Partial<Record<string, string>>;
    };

import { type RequiredPath } from '@formisch/react';

import { type TMaybeNull, type TNonEmptyArray } from './utils';

export type TFormFieldPath = RequiredPath;

export type TFieldErrors = TMaybeNull<TNonEmptyArray<string>>;

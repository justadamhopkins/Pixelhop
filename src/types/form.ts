import { type RequiredPath } from '@formisch/react';

import { type TNonEmptyArray } from './utils';

export type TFormFieldPath = RequiredPath;

export type TFieldErrors = TNonEmptyArray<string> | null;

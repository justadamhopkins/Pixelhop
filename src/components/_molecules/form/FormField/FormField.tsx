import { Field as BaseField } from '@base-ui/react/field';
import { type PropsWithChildren } from 'react';

import { FieldError } from '@atoms/form/FieldError';
import { FieldHint } from '@atoms/form/FieldHint';
import { Label } from '@atoms/form/Label';
import { type TFieldErrors } from '@typings/form';
import { type TMaybeUndefined } from '@typings/utils';
import { isNull } from '@utils/primitives/boolean';

import { formFieldVariants } from './FormField.variants';

export interface IFormFieldProps {
  label: string;
  isOptional?: boolean;
  hint?: TMaybeUndefined<string>;
  errors: TFieldErrors;
}

export const FormField = ({
  label,
  isOptional = false,
  hint,
  errors,
  children,
}: PropsWithChildren<IFormFieldProps>) => (
  <BaseField.Root
    invalid={!isNull(errors)}
    className={formFieldVariants()}
  >
    <Label isOptional={isOptional}>{label}</Label>
    {children}
    <FieldError errors={errors} />
    {hint && <FieldHint>{hint}</FieldHint>}
  </BaseField.Root>
);

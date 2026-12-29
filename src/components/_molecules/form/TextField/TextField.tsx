import { type FieldElementProps } from '@formisch/react';

import { Input } from '@atoms/form/Input';
import { FormField } from '@molecules/form/FormField';
import { type TFieldErrors } from '@typings/form';
import { type TMaybeUndefined } from '@typings/utils';

export interface ITextFieldProps extends FieldElementProps {
  input: TMaybeUndefined<string>;
  errors: TFieldErrors;
  label: string;
  isOptional?: boolean;
  hint?: string;
  type?: 'text' | 'email' | 'tel' | 'url';
  autoComplete?: string;
  placeholder?: string;
}

export const TextField = ({
  input,
  errors,
  label,
  isOptional = false,
  hint,
  type = 'text',
  ...controlProps
}: ITextFieldProps) => (
  <FormField
    label={label}
    isOptional={isOptional}
    hint={hint}
    errors={errors}
  >
    <Input
      {...controlProps}
      value={input ?? ''}
      type={type}
      required={!isOptional}
    />
  </FormField>
);

import { Textarea } from '@atoms/form/Textarea';
import { type FieldElementProps } from '@formisch/react';
import { FormField } from '@molecules/form/FormField';
import { type TFieldErrors } from '@typings/form';

export interface ITextareaFieldProps extends FieldElementProps {
  input: string | undefined;
  errors: TFieldErrors;
  label: string;
  isOptional?: boolean;
  hint?: string;
  autoComplete?: string;
  placeholder?: string;
  rows?: number;
}

export const TextareaField = ({
  input,
  errors,
  label,
  isOptional = false,
  hint,
  ...controlProps
}: ITextareaFieldProps) => (
  <FormField
    label={label}
    isOptional={isOptional}
    hint={hint}
    errors={errors}
  >
    <Textarea
      {...controlProps}
      value={input ?? ''}
      required={!isOptional}
    />
  </FormField>
);

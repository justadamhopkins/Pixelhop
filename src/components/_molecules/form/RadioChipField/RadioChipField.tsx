import { Field as BaseField } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { type Ref, useId } from 'react';

import { FieldError } from '@atoms/form/FieldError';
import { FieldHint } from '@atoms/form/FieldHint';
import { labelVariants } from '@atoms/form/Label';
import { RadioChipGroup } from '@atoms/form/RadioChipGroup';
import { type TFieldErrors } from '@typings/form';
import { type TMaybeUndefined } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { isNull } from '@utils/primitives/boolean';

import { radioChipFieldVariants } from './RadioChipField.variants';

export interface IRadioChipFieldItem {
  value: string;
  label: string;
}

export interface IRadioChipFieldProps {
  value: TMaybeUndefined<string>;
  onValueChange: (value: string) => void;
  errors: TFieldErrors;
  label: string;
  hint?: string;
  items: IRadioChipFieldItem[];
  isOptional?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const RadioChipField = ({
  value,
  onValueChange,
  errors,
  label,
  hint,
  items,
  isOptional = false,
  inputRef,
  onFocus,
  onBlur,
}: IRadioChipFieldProps) => {
  const errorId = useId();
  const hintId = useId();
  const describedBy =
    [!isNull(errors) && errorId, hint && hintId].filter(Boolean).join(' ') ||
    undefined;

  return (
    <BaseField.Root invalid={!isNull(errors)}>
      <Fieldset.Root className={radioChipFieldVariants()}>
        <Fieldset.Legend className={labelVariants().root}>
          {label}
        </Fieldset.Legend>
        <RadioChipGroup
          value={value ?? ''}
          onValueChange={onValueChange}
          isRequired={!isOptional}
          onFocus={onFocus}
          onBlur={onBlur}
          aria-describedby={describedBy}
        >
          <ListRenderer
            items={items}
            getId={({ item }) => item.value}
            render={({ item, index }) => (
              <RadioChipGroup.Item
                value={item.value}
                label={item.label}
                inputRef={index === 0 ? inputRef : undefined}
              />
            )}
          />
        </RadioChipGroup>
        <FieldError
          id={errorId}
          errors={errors}
        />
        {hint && <FieldHint id={hintId}>{hint}</FieldHint>}
      </Fieldset.Root>
    </BaseField.Root>
  );
};

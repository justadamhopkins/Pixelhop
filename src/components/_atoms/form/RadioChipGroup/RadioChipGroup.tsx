'use client';

import { RadioGroup } from '@base-ui/react/radio-group';
import { type FocusEvent, type PropsWithChildren } from 'react';

import { Item } from './components/Item';
import {
  type TRadioChipGroupVariants,
  radioChipGroupVariants,
} from './RadioChipGroup.variants';

export interface IRadioChipGroupProps extends TRadioChipGroupVariants {
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  isRequired?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  'aria-labelledby'?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export const RadioChipGroup = ({
  value,
  onValueChange,
  name,
  isRequired,
  onFocus,
  onBlur,
  variant,
  children,
  ...ariaProps
}: PropsWithChildren<IRadioChipGroupProps>) => {
  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      onBlur?.();
    }
  };

  return (
    <RadioGroup
      value={value}
      onValueChange={onValueChange}
      name={name}
      required={isRequired}
      onFocus={onFocus}
      onBlur={handleBlur}
      className={radioChipGroupVariants({ variant }).root}
      {...ariaProps}
    >
      {children}
    </RadioGroup>
  );
};

RadioChipGroup.Item = Item;

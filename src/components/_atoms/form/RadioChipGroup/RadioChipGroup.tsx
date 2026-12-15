'use client';

import { RadioGroup } from '@base-ui/react/radio-group';
import { type PropsWithChildren } from 'react';

import { Item } from './components/Item';
import {
  type TRadioChipGroupVariants,
  radioChipGroupVariants,
} from './RadioChipGroup.variants';

export interface IRadioChipGroupProps extends TRadioChipGroupVariants {
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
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
  onFocus,
  onBlur,
  variant,
  children,
  ...ariaProps
}: PropsWithChildren<IRadioChipGroupProps>) => (
  <RadioGroup
    value={value}
    onValueChange={onValueChange}
    name={name}
    onFocus={onFocus}
    onBlur={onBlur}
    className={radioChipGroupVariants({ variant }).root}
    {...ariaProps}
  >
    {children}
  </RadioGroup>
);

RadioChipGroup.Item = Item;

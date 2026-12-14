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
  'aria-labelledby'?: string;
  'aria-label'?: string;
}

export const RadioChipGroup = ({
  value,
  onValueChange,
  name,
  variant,
  children,
  ...accessibleName
}: PropsWithChildren<IRadioChipGroupProps>) => (
  <RadioGroup
    value={value}
    onValueChange={onValueChange}
    name={name}
    className={radioChipGroupVariants({ variant }).root}
    {...accessibleName}
  >
    {children}
  </RadioGroup>
);

RadioChipGroup.Item = Item;

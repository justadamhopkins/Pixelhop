'use client';

import { Radio } from '@base-ui/react/radio';
import { type Ref } from 'react';

import { type TMaybeUndefined } from '@typings/utils';

import { radioChipGroupVariants } from '../../RadioChipGroup.variants';

export interface IItemProps {
  value: string;
  label: string;
  inputRef?: TMaybeUndefined<Ref<HTMLInputElement>>;
}

export const Item = ({ value, label, inputRef }: IItemProps) => {
  const classNames = radioChipGroupVariants();

  return (
    <label className={classNames.item}>
      <Radio.Root
        value={value}
        inputRef={inputRef}
        className={classNames.radio}
      >
        <Radio.Indicator className={classNames.indicator} />
      </Radio.Root>
      {label}
    </label>
  );
};

'use client';

import { Radio } from '@base-ui/react/radio';

import { radioChipGroupVariants } from '../../RadioChipGroup.variants';

export interface IItemProps {
  value: string;
  label: string;
}

export const Item = ({ value, label }: IItemProps) => {
  const classNames = radioChipGroupVariants();

  return (
    <label className={classNames.item}>
      <Radio.Root
        value={value}
        className={classNames.radio}
      >
        <Radio.Indicator className={classNames.indicator} />
      </Radio.Root>
      {label}
    </label>
  );
};

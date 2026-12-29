import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import {
  type TNumberBadgeVariants,
  numberBadgeVariants,
} from './NumberBadge.variants';

export interface INumberBadgeProps
  extends
    TNumberBadgeVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'span'>, 'children'>> {
  number: string;
}

export const NumberBadge = ({
  number,
  variant,
  ...rest
}: INumberBadgeProps) => (
  <span
    {...rest}
    className={numberBadgeVariants({ variant })}
  >
    {number}
  </span>
);

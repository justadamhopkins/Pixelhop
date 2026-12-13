import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TNumberBadgeVariants,
  numberBadgeVariants,
} from './NumberBadge.variants';

export interface INumberBadgeProps
  extends
    TNumberBadgeVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'span'>> {}

export const NumberBadge = ({
  children,
  variant,
  ...rest
}: INumberBadgeProps) => (
  <span
    {...rest}
    className={numberBadgeVariants({ variant })}
  >
    {children}
  </span>
);

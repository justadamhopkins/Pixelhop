import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TDividerVariants, dividerVariants } from './Divider.variants';

export interface IDividerProps
  extends TDividerVariants, TWithoutClassName<ComponentPropsWithoutRef<'hr'>> {}

export const Divider = ({ variant, ...rest }: IDividerProps) => (
  <hr
    {...rest}
    className={dividerVariants({ variant })}
  />
);

import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { navPillVariants } from '../../NavPill.variants';

export type TNavPillMenuProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Menu = ({ children, ...rest }: TNavPillMenuProps) => (
  <div
    {...rest}
    className={navPillVariants().menu}
  >
    {children}
  </div>
);

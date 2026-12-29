import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { navPillVariants } from '../../NavPill.variants';

export type TNavPillLogoProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Logo = ({ children, ...rest }: TNavPillLogoProps) => (
  <div
    {...rest}
    className={navPillVariants().logo}
  >
    {children}
  </div>
);

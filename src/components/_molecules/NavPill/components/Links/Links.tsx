import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { navPillVariants } from '../../NavPill.variants';

export type TNavPillLinksProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Links = ({ children, ...rest }: TNavPillLinksProps) => (
  <div
    {...rest}
    className={navPillVariants().links}
  >
    {children}
  </div>
);

import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { navPillVariants } from '../../NavPill.variants';

export type TNavPillActionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Action = ({ children, ...rest }: TNavPillActionProps) => (
  <div
    {...rest}
    className={navPillVariants().action}
  >
    {children}
  </div>
);

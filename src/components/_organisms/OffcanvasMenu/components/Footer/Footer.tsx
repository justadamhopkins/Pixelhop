import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { offcanvasMenuVariants } from '../../OffcanvasMenu.variants';

export type TOffcanvasMenuFooterProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Footer = ({ children }: TOffcanvasMenuFooterProps) => (
  <div className={offcanvasMenuVariants().footer}>{children}</div>
);

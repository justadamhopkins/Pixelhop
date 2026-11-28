import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { offcanvasMenuVariants } from '../../OffcanvasMenu.variants';

export type TOffcanvasMenuNavProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Nav = ({ children }: TOffcanvasMenuNavProps) => (
  <div className={offcanvasMenuVariants().nav}>{children}</div>
);

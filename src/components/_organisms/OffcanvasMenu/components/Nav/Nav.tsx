import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TOffcanvasMenuNavProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Nav = ({ children }: TOffcanvasMenuNavProps) => (
  <div className="flex-1">{children}</div>
);

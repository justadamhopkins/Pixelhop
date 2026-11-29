import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSiteFooterLinksProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Links = ({ children }: TSiteFooterLinksProps) => (
  <div className="flex">{children}</div>
);

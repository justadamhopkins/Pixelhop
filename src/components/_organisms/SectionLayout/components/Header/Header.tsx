import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { headerVariants } from './Header.variants';

export type TSectionLayoutHeaderProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Header = ({ children }: TSectionLayoutHeaderProps) => (
  <div className={headerVariants()}>{children}</div>
);

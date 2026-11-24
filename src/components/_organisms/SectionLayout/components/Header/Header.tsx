import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { headerVariants } from './Header.variants';

export type TSectionLayoutHeaderProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'header'>, 'children'>
>;

export const Header = ({ children }: TSectionLayoutHeaderProps) => (
  <header className={headerVariants()}>{children}</header>
);

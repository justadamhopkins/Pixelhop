import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TSectionLayoutHeaderProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'header'>, 'children'>
>;

export const Header = ({ children }: TSectionLayoutHeaderProps) => (
  <header className="flex flex-wrap items-end justify-between gap-retro-m">
    {children}
  </header>
);

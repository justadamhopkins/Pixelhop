import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

const HEADER_CLASSES = 'flex flex-wrap items-end justify-between gap-space-s';

export type TSectionLayoutHeaderProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'header'>, 'children'>
>;

export const Header = ({ children }: TSectionLayoutHeaderProps) => (
  <header className={HEADER_CLASSES}>{children}</header>
);

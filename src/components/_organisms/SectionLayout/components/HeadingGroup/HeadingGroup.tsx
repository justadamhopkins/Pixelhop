import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => (
  <hgroup className="flex flex-col gap-space-s">{children}</hgroup>
);

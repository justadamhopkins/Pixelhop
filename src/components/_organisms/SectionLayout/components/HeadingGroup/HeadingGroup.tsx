import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

const HEADING_GROUP_CLASSES = 'flex flex-col gap-space-s';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => (
  <hgroup className={HEADING_GROUP_CLASSES}>{children}</hgroup>
);

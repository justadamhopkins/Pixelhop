import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { headingGroupVariants } from './HeadingGroup.variants';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => (
  <hgroup className={headingGroupVariants()}>{children}</hgroup>
);

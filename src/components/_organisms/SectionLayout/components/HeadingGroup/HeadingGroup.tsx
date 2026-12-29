import { Children, type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => {
  const hasSeveralParts = Children.toArray(children).length > 1;

  if (!hasSeveralParts) {
    return children;
  }

  return <hgroup className="flex flex-col gap-retro-s">{children}</hgroup>;
};

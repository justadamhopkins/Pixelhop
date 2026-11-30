import { type TWithoutClassName } from '@typings/utils';
import { Children, type ComponentPropsWithoutRef } from 'react';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => {
  const hasSeveralParts = Children.toArray(children).length > 1;

  if (!hasSeveralParts) {
    return children;
  }

  return <hgroup className="flex flex-col gap-space-s">{children}</hgroup>;
};

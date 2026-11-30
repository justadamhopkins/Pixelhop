import { type TWithoutClassName } from '@typings/utils';
import { hasArrayGotValues } from '@utils/primitives/boolean';
import { Children, type ComponentPropsWithoutRef } from 'react';

export type TSectionLayoutHeadingGroupProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'hgroup'>, 'children'>
>;

/**
 * Groups a heading with its eyebrow or intro. A lone heading renders without
 * the `hgroup`, which only means something when there is more than one part.
 */
export const HeadingGroup = ({ children }: TSectionLayoutHeadingGroupProps) => {
  const [, ...extraParts] = Children.toArray(children);
  const hasSeveralParts = hasArrayGotValues(extraParts);

  if (!hasSeveralParts) {
    return children;
  }

  return <hgroup className="flex flex-col gap-space-s">{children}</hgroup>;
};

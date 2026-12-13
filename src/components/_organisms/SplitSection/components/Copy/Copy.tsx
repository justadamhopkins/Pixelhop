import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSplitSectionCopyProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Copy = ({ children }: TSplitSectionCopyProps) => (
  <div className="flex min-w-0 flex-col gap-retro-m [&>p]:max-w-[62ch] [&>p]:type-retro-body-l">
    {children}
  </div>
);

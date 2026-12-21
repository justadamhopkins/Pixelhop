import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSplitSectionCopyProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Copy = ({ children }: TSplitSectionCopyProps) => (
  <div className="flex min-w-0 flex-col gap-retro-m [&>p]:max-w-[60ch] [&>p]:type-retro-body-l [&>p]:text-pretty lg:[&>p]:max-w-[42ch]">
    {children}
  </div>
);

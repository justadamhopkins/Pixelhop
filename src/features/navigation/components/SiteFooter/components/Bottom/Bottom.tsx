import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSiteFooterBottomProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Bottom = ({ children }: TSiteFooterBottomProps) => (
  <div className="flex flex-wrap justify-between gap-space-xs border-t-3 border-ink pt-space-s type-small font-medium">
    {children}
  </div>
);

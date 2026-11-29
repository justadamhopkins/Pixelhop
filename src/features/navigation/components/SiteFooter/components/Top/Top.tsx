import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSiteFooterTopProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Top = ({ children }: TSiteFooterTopProps) => (
  <div className="flex flex-wrap items-start justify-between gap-x-space-2xl gap-y-space-l">
    {children}
  </div>
);

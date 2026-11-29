import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSiteFooterBrandProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Brand = ({ children }: TSiteFooterBrandProps) => (
  <div className="flex max-w-95 flex-[1_1_17.5rem] flex-col items-start gap-space-s">
    {children}
  </div>
);

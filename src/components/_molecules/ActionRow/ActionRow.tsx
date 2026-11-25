import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TActionRowProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const ActionRow = ({ children, ...rest }: TActionRowProps) => (
  <div
    {...rest}
    className="flex flex-wrap items-end justify-between gap-x-space-xl gap-y-space-m"
  >
    {children}
  </div>
);

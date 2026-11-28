import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TOffcanvasMenuFooterProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Footer = ({ children }: TOffcanvasMenuFooterProps) => (
  <div className="flex flex-col items-start gap-3 px-5 pt-8 pb-7">
    {children}
  </div>
);

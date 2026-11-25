import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TQuoteBlockQuoteProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

// max-w-252.5 is the 1000px quote width (max-w-250) plus the 10px of shadow
// room (pr-2.5), since the box includes its padding.
export const Quote = ({ children }: TQuoteBlockQuoteProps) => (
  <div className="max-w-252.5 pr-2.5 pb-2.5">{children}</div>
);

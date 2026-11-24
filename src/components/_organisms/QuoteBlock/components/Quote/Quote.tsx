import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { quoteBlockVariants } from '../../QuoteBlock.variants';

export type TQuoteBlockQuoteProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Quote = ({ children }: TQuoteBlockQuoteProps) => (
  <div className={quoteBlockVariants()}>{children}</div>
);

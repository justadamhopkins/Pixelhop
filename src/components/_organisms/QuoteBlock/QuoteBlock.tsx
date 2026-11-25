import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { Quote } from './components/Quote';

export interface IQuoteBlockProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {}

export const QuoteBlock = ({
  variant,
  size,
  children,
  ...rest
}: IQuoteBlockProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size={size}
  >
    {children}
  </SectionLayout>
);

QuoteBlock.Quote = Quote;

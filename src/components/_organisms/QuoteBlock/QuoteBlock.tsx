import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { quoteBlockVariants } from './QuoteBlock.variants';

export interface IQuoteBlockProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  quote: ReactNode;
}

export const QuoteBlock = ({
  quote,
  variant,
  size,
  children,
  ...rest
}: IQuoteBlockProps) => {
  const classNames = quoteBlockVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <div className={classNames.room}>
        <div className={classNames.quote}>{quote}</div>
      </div>
    </SectionLayout>
  );
};

import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';

import { quoteBlockVariants } from './QuoteBlock.variants';

export type TQuoteBlockProps = ISectionLayoutProps;

export const QuoteBlock = ({ children, ...rest }: TQuoteBlockProps) => {
  const classNames = quoteBlockVariants();

  return (
    <SectionLayout {...rest}>
      <div className={classNames.room}>
        <div className={classNames.quote}>{children}</div>
      </div>
    </SectionLayout>
  );
};

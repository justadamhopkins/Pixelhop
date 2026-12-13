import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TBrowserSlotCardVariants,
  browserSlotCardVariants,
} from './BrowserSlotCard.variants';
import { Content } from './components/Content';
import { Stage } from './components/Stage';

export type TBrowserSlotCardProps<C extends ElementType = 'div'> =
  TPolymorphicProps<C, TBrowserSlotCardVariants>;

export const BrowserSlotCard = <C extends ElementType = 'div'>({
  as,
  variant,
  children,
  ...rest
}: TBrowserSlotCardProps<C>) => {
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      {...rest}
      className={browserSlotCardVariants({ variant }).root}
    >
      {children}
    </Component>
  );
};

BrowserSlotCard.Content = Content;
BrowserSlotCard.Stage = Stage;

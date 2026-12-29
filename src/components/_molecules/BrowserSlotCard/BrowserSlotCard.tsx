import { type ElementType } from 'react';

import { type TPolymorphicProps } from '@typings/polymorphic';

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
  const classNames = browserSlotCardVariants({ variant });

  return (
    <Component
      {...rest}
      className={classNames.root}
    >
      <div className={classNames.layout}>{children}</div>
    </Component>
  );
};

BrowserSlotCard.Content = Content;
BrowserSlotCard.Stage = Stage;

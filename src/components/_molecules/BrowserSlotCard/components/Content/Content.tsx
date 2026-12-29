import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { browserSlotCardVariants } from '../../BrowserSlotCard.variants';

export type TBrowserSlotCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({
  children,
  ...rest
}: TBrowserSlotCardContentProps) => (
  <div
    {...rest}
    className={browserSlotCardVariants().content}
  >
    {children}
  </div>
);

import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { browserSlotCardVariants } from '../../BrowserSlotCard.variants';

export type TBrowserSlotCardStageProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Stage = ({ children, ...rest }: TBrowserSlotCardStageProps) => (
  <div
    {...rest}
    className={browserSlotCardVariants().stage}
  >
    {children}
  </div>
);

import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import {
  type TBrowserSlotVariants,
  browserSlotVariants,
} from './BrowserSlot.variants';

export interface IBrowserSlotProps
  extends
    TBrowserSlotVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

export const BrowserSlot = ({
  children,
  variant,
  ...rest
}: IBrowserSlotProps) => {
  const classNames = browserSlotVariants({ variant });

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      <div
        aria-hidden="true"
        className={classNames.bar}
      >
        <span className={classNames.dot} />
        <span className={classNames.dot} />
        <span className={classNames.dot} />
      </div>
      <div className={classNames.body}>{children}</div>
    </div>
  );
};

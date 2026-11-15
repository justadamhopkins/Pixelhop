import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TBrowserFrameVariants,
  browserFrameVariants,
} from './BrowserFrame.variants';

export interface IBrowserFrameProps
  extends
    TBrowserFrameVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

export const BrowserFrame = ({
  children,
  variant,
  hasUrlBar,
  hasShadow,
  ...rest
}: IBrowserFrameProps) => {
  const classNames = browserFrameVariants({ variant, hasUrlBar, hasShadow });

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
        {hasUrlBar && <span className={classNames.url} />}
      </div>
      <div className={classNames.body}>{children}</div>
    </div>
  );
};

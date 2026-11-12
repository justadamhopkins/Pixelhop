import { type VariantsOf } from '@lynstack/class-recipe';
import { type ComponentPropsWithoutRef } from 'react';

import { browserFrameVariants } from './BrowserFrame.variants';

export interface IBrowserFrameProps
  extends
    VariantsOf<typeof browserFrameVariants>,
    Omit<ComponentPropsWithoutRef<'div'>, 'className'> {}

export const BrowserFrame = ({
  children,
  variant,
  ...rest
}: IBrowserFrameProps) => {
  const classNames = browserFrameVariants({ variant });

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

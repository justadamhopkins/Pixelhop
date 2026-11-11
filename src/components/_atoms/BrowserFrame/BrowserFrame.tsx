import { type VariantsOf } from '@lynstack/class-recipe';
import { type ReactNode } from 'react';

import { browserFrameRecipe } from './BrowserFrame.variants';

export interface IBrowserFrameProps extends VariantsOf<
  typeof browserFrameRecipe
> {
  children: ReactNode;
}

export const BrowserFrame = ({ children, variant }: IBrowserFrameProps) => {
  const classNames = browserFrameRecipe({ variant });

  return (
    <div className={classNames.root}>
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

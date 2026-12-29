import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type THeroFrameProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Frame = ({ children }: THeroFrameProps) => (
  <div className="absolute right-[12%] bottom-[15%] left-[9%] -rotate-3">
    {children}
  </div>
);

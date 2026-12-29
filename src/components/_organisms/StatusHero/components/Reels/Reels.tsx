import { Children, type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { reelsVariants } from './Reels.variants';

export interface IStatusHeroReelsProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
> {
  label: string;
}

export const Reels = ({ label, children }: IStatusHeroReelsProps) => {
  const count = Children.count(children);
  const size = count > 4 ? 'sm' : count === 4 ? 'md' : 'lg';

  return (
    <div
      role="img"
      aria-label={label}
      className={reelsVariants({ size })}
    >
      {children}
    </div>
  );
};

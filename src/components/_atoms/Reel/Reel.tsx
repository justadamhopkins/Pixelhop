import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TReelVariants, reelVariants } from './Reel.variants';

export interface IReelProps
  extends
    TReelVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'span'>, 'children'>> {}

/**
 * One slot reel column. Children are the symbols, one element each; the last
 * one is where it lands. The caller names the whole display for screen readers.
 */
export const Reel = ({ variant, children }: IReelProps) => {
  const classNames = reelVariants({ variant });

  return (
    <span
      aria-hidden="true"
      className={classNames.root}
    >
      <span className={classNames.strip}>{children}</span>
    </span>
  );
};

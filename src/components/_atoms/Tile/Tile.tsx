import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TTileVariants, tileVariants } from './Tile.variants';

export type TTileProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  TTileVariants & { letter: string; children?: never }
>;

/**
 * One display letter cell. A row of tiles spells a word: the caller draws the
 * outline and dividers, and puts the real word in `VisuallyHidden`.
 */
export const Tile = <C extends ElementType = 'span'>({
  as,
  variant,
  size,
  delay,
  letter,
  ...rest
}: TTileProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={tileVariants({ variant, size, delay })}
    >
      {letter}
    </Component>
  );
};

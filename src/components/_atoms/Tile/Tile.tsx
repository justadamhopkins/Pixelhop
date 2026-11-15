import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TTileVariants, tileVariants } from './Tile.variants';

export type TTileProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  TTileVariants
>;

/**
 * Square frame, usually around an icon. Renders a `span` by default; pass
 * `as="div"` when it wraps block content (paragraphs, headings, divs).
 */
export const Tile = <C extends ElementType = 'span'>({
  as,
  variant,
  size,
  hasShadow,
  children,
  ...rest
}: TTileProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={tileVariants({ variant, size, hasShadow })}
    >
      {children}
    </Component>
  );
};

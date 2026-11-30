import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type THighlightVariants,
  highlightVariants,
} from './Highlight.variants';

export type THighlightProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  THighlightVariants
>;

/**
 * Brand emphasis on a run of text. Renders a `span` by default; pass
 * `as="mark"` only when the text is highlighted for relevance (e.g. a
 * search match), or `as="em"` / `as="strong"` when it carries stress.
 */
export const Highlight = <C extends ElementType = 'span'>({
  as,
  variant,
  layout,
  children,
  ...rest
}: THighlightProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={highlightVariants({ variant, layout })}
    >
      {children}
    </Component>
  );
};

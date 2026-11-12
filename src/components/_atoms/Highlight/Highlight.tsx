import { type VariantsOf } from '@lynstack/class-recipe';
import { type ComponentPropsWithoutRef } from 'react';

import { highlightVariants } from './Highlight.variants';

export interface IHighlightProps
  extends
    VariantsOf<typeof highlightVariants>,
    Omit<ComponentPropsWithoutRef<'mark'>, 'className'> {}

export const Highlight = ({ children, variant, ...rest }: IHighlightProps) => {
  return (
    <mark
      {...rest}
      className={highlightVariants({ variant })}
    >
      {children}
    </mark>
  );
};

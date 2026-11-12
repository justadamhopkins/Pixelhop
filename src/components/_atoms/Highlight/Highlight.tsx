import { type ComponentPropsWithoutRef } from 'react';

import {
  type THighlightVariants,
  highlightVariants,
} from './Highlight.variants';

export interface IHighlightProps
  extends
    THighlightVariants,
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

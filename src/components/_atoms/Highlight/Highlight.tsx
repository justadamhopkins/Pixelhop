import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type THighlightVariants,
  highlightVariants,
} from './Highlight.variants';

export interface IHighlightProps
  extends
    THighlightVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'mark'>> {}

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

import { type VariantsOf } from '@lynstack/class-recipe';
import { type ReactNode } from 'react';

import { highlightRecipe } from './Highlight.variants';

export interface IHighlightProps extends VariantsOf<typeof highlightRecipe> {
  children: ReactNode;
}

export const Highlight = ({ children, variant }: IHighlightProps) => {
  return <mark className={highlightRecipe({ variant })}>{children}</mark>;
};

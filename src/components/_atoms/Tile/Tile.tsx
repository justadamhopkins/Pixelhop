import { type VariantsOf } from '@lynstack/class-recipe';
import { type ReactNode } from 'react';

import { tileRecipe } from './Tile.variants';

export interface ITileProps extends VariantsOf<typeof tileRecipe> {
  children?: ReactNode;
}

export const Tile = ({ children, variant, size, hasShadow }: ITileProps) => {
  return (
    <span className={tileRecipe({ variant, size, hasShadow })}>{children}</span>
  );
};

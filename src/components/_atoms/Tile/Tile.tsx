import { type VariantsOf } from '@lynstack/class-recipe';
import { type ComponentPropsWithoutRef } from 'react';

import { tileVariants } from './Tile.variants';

export interface ITileProps
  extends
    VariantsOf<typeof tileVariants>,
    Omit<ComponentPropsWithoutRef<'span'>, 'className'> {}

export const Tile = ({
  children,
  variant,
  size,
  hasShadow,
  ...rest
}: ITileProps) => {
  return (
    <span
      {...rest}
      className={tileVariants({ variant, size, hasShadow })}
    >
      {children}
    </span>
  );
};

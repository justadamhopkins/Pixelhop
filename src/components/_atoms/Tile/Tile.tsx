import { type ComponentPropsWithoutRef } from 'react';

import { type TTileVariants, tileVariants } from './Tile.variants';

export interface ITileProps
  extends TTileVariants, Omit<ComponentPropsWithoutRef<'span'>, 'className'> {}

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

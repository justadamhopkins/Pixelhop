import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { type TTileVariants, tileVariants } from './Tile.variants';

export interface ITileProps
  extends TTileVariants, TWithoutClassName<ComponentPropsWithoutRef<'span'>> {}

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

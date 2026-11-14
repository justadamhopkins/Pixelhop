import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { type TIconVariants, iconVariants } from './Icon.variants';

export interface IIconGlyphProps
  extends
    Omit<TIconVariants, 'turn'>,
    TWithoutClassName<ComponentPropsWithoutRef<'svg'>> {
  /** Accessible name. Without it the icon is hidden from assistive tech. */
  label?: string;
}

export interface IIconBaseProps
  extends TIconVariants, TWithoutClassName<ComponentPropsWithoutRef<'svg'>> {
  label?: string;
}

/** Shared svg shell: sizing, colour and aria for every icon glyph. */
export const IconBase = ({
  label,
  variant,
  size,
  turn,
  children,
  ...rest
}: IIconBaseProps) => {
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  return (
    <svg
      {...ariaProps}
      {...rest}
      className={iconVariants({ variant, size, turn })}
    >
      {children}
    </svg>
  );
};

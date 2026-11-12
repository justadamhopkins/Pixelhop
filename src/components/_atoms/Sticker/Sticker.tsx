import { type ComponentPropsWithoutRef } from 'react';

import { type TStickerVariants, stickerVariants } from './Sticker.variants';

export interface IStickerProps
  extends
    TStickerVariants,
    Omit<ComponentPropsWithoutRef<'span'>, 'className'> {}

export const Sticker = ({
  children,
  variant,
  tilt,
  case: textCase,
  ...rest
}: IStickerProps) => {
  return (
    <span
      {...rest}
      className={stickerVariants({ variant, tilt, case: textCase })}
    >
      {children}
    </span>
  );
};

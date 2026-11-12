import { type VariantsOf } from '@lynstack/class-recipe';
import { type ComponentPropsWithoutRef } from 'react';

import { stickerVariants } from './Sticker.variants';

export interface IStickerProps
  extends
    VariantsOf<typeof stickerVariants>,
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

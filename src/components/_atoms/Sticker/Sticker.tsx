import { type VariantsOf } from '@lynstack/class-recipe';
import { type ReactNode } from 'react';

import { stickerRecipe } from './Sticker.variants';

export interface IStickerProps extends VariantsOf<typeof stickerRecipe> {
  children: ReactNode;
}

export const Sticker = ({
  children,
  variant,
  tilt,
  case: textCase,
}: IStickerProps) => {
  return (
    <span className={stickerRecipe({ variant, tilt, case: textCase })}>
      {children}
    </span>
  );
};

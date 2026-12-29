import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const radioChipFieldVariants = cva({
  base: 'flex min-w-0 flex-col gap-2',
  variants: {},
});

export type TRadioChipFieldVariants = VariantsOf<typeof radioChipFieldVariants>;

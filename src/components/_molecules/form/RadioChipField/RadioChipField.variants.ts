import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const radioChipFieldVariants = cva({
  base: 'flex min-w-0 flex-col gap-2',
  variants: {},
});

export type TRadioChipFieldVariants = VariantsOf<typeof radioChipFieldVariants>;

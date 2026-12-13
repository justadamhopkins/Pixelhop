import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const callToActionVariants = cva({
  base: 'grid items-center gap-x-retro-3xl gap-y-retro-xl lg:grid-cols-2',
  variants: {},
});

export type TCallToActionVariants = VariantsOf<typeof callToActionVariants>;

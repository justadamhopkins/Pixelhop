import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const callToActionVariants = cva({
  base: 'grid items-center gap-retro-xl sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-cols-2 lg:gap-x-retro-3xl',
  variants: {},
});

export type TCallToActionVariants = VariantsOf<typeof callToActionVariants>;

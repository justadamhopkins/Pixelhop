import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const splitSectionVariants = cva({
  base: 'grid items-center gap-x-retro-split gap-y-retro-xl sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]',
  variants: {},
});

export type TSplitSectionVariants = VariantsOf<typeof splitSectionVariants>;

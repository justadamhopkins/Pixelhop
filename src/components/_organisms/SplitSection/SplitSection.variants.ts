import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const splitSectionVariants = cva({
  base: 'grid items-center gap-x-retro-3xl gap-y-retro-xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]',
  variants: {},
});

export type TSplitSectionVariants = VariantsOf<typeof splitSectionVariants>;

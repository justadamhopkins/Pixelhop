import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const formFieldVariants = cva({
  base: 'flex min-w-0 flex-col gap-2',
  variants: {},
});

export type TFormFieldVariants = VariantsOf<typeof formFieldVariants>;

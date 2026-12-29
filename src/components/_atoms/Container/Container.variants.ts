import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const containerVariants = cva({
  base: 'mx-auto w-full px-retro-gutter',
  variants: {
    width: { content: 'max-w-content', site: 'max-w-site' },
  },
  defaultVariants: { width: 'content' },
});

export type TContainerVariants = VariantsOf<typeof containerVariants>;

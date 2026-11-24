import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const containerVariants = cva({
  base: 'mx-auto w-full px-space-s-xl',
  variants: {
    width: { content: 'max-w-content', site: 'max-w-site' },
  },
  defaultVariants: { width: 'content' },
});

export type TContainerVariants = VariantsOf<typeof containerVariants>;

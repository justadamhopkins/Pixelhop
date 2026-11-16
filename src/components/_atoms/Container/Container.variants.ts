import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const containerVariants = cva({
  base: 'mx-auto w-full px-space-s-xl',
  variants: {
    variant: { primary: '' },
    width: { content: 'max-w-content', site: 'max-w-site' },
  },
  defaultVariants: { variant: 'primary', width: 'content' },
});

export type TContainerVariants = VariantsOf<typeof containerVariants>;

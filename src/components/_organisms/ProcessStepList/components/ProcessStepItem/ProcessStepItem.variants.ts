import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

// On desktop each item with an arrow reserves the arrow's width (size-12 icon
// plus px-3 on both sides = 18) as its flex basis, then every item grows
// equally. That keeps the steps equal width.
export const processStepItemVariants = cva({
  base: 'flex min-w-0 flex-col md:grow md:flex-row',
  variants: {
    hasArrow: {
      true: 'md:basis-18',
      false: 'md:basis-0',
    },
  },
  defaultVariants: { hasArrow: false },
});

export type TProcessStepItemVariants = VariantsOf<
  typeof processStepItemVariants
>;

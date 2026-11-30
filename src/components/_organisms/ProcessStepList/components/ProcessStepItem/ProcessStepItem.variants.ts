import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

// Phone: the arrow sits under its step, turned to point down.
// Tablet (2×2): the arrow sits in the column gap (gap-x-18) to the right of the
// first step in each row. The step that ends a row has none.
// Wide screens: each item with an arrow reserves the arrow's width (size-12
// icon plus px-3 on both sides = 18) as its flex basis, then every item grows
// equally. That keeps the steps equal width.
export const processStepItemVariants = sva({
  slots: ['root', 'arrow'],
  base: {
    root: 'flex min-w-0 flex-col md:max-xl:relative xl:grow xl:flex-row',
    arrow:
      'flex shrink-0 items-center justify-center max-md:rotate-90 max-md:self-center max-md:py-3.5 md:max-xl:absolute md:max-xl:inset-y-0 md:max-xl:left-full md:max-xl:w-18 xl:px-3',
  },
  variants: {
    hasArrow: {
      true: { root: 'xl:basis-18' },
      false: { root: 'xl:basis-0' },
    },
    isRowEnd: {
      true: { arrow: 'md:max-xl:hidden' },
      false: {},
    },
  },
  defaultVariants: { hasArrow: false, isRowEnd: false },
});

export type TProcessStepItemVariants = VariantsOf<
  typeof processStepItemVariants
>;

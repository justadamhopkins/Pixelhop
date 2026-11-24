import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

// On desktop each non-last item reserves the arrow's width (size-12 icon plus
// px-3 on both sides = 18) as its flex basis, then every item grows equally.
// That keeps the steps equal width, as when the arrows were separate items.
export const processStepListVariants = sva({
  slots: ['scroll', 'list', 'step', 'body', 'arrow'],
  base: {
    scroll: 'overflow-x-auto pr-2 pb-2',
    list: 'flex flex-col items-stretch md:min-w-240 md:flex-row',
    step: 'flex min-w-0 flex-col md:grow md:basis-0 md:flex-row md:not-last:basis-18',
    body: 'grid min-w-0 flex-1',
    arrow:
      'flex shrink-0 items-center justify-center max-md:rotate-90 max-md:self-center max-md:py-3.5 md:px-3',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TProcessStepListVariants = VariantsOf<
  typeof processStepListVariants
>;

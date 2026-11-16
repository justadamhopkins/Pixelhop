import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const processStepListVariants = sva({
  slots: ['scroll', 'list', 'step', 'arrow'],
  base: {
    scroll: 'overflow-x-auto pr-2 pb-2',
    list: 'flex flex-col items-stretch md:min-w-240 md:flex-row',
    step: 'grid min-w-0 flex-1',
    arrow:
      'flex shrink-0 items-center justify-center max-md:rotate-90 max-md:py-3.5 md:px-3',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TProcessStepListVariants = VariantsOf<
  typeof processStepListVariants
>;

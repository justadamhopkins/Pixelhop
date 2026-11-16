import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const projectListVariants = sva({
  slots: ['list', 'footer'],
  base: {
    list: 'grid grid-cols-1 gap-space-l pr-2.5 pb-2.5',
    footer: 'self-start',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TProjectListVariants = VariantsOf<typeof projectListVariants>;

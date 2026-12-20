import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const wordRotateVariants = sva({
  slots: ['root', 'slot', 'sizer', 'pill', 'clip', 'word'],
  base: {
    root: 'whitespace-nowrap',
    slot: 'inline-grid',
    sizer: 'invisible col-start-1 row-start-1',
    pill: 'col-start-1 row-start-1 justify-self-start',
    clip: 'relative inline-flex overflow-hidden align-bottom',
    word: 'inline-block whitespace-nowrap',
  },
  variants: {},
});

export type TWordRotateVariants = VariantsOf<typeof wordRotateVariants>;

import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const linkGroupVariants = sva({
  slots: ['root', 'label', 'list'],
  base: {
    root: 'flex flex-col gap-1.5',
    label: 'type-label',
    list: 'flex flex-col gap-1',
  },
  variants: {
    variant: { primary: { label: 'text-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TLinkGroupVariants = VariantsOf<typeof linkGroupVariants>;

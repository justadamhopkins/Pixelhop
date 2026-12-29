import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const heroVariants = sva({
  slots: ['root', 'text', 'intro'],
  base: {
    root: 'grid gap-x-retro-3xl gap-y-retro-xl lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:content-center',
    text: 'flex min-w-0 flex-col items-start gap-retro-xl',
    intro: 'max-w-[46ch] type-retro-body-l text-retro-ink',
  },
  variants: {},
});

export type THeroVariants = VariantsOf<typeof heroVariants>;

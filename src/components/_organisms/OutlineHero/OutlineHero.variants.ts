import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const outlineHeroVariants = sva({
  slots: ['content', 'display', 'lede', 'extra'],
  base: {
    content: 'flex flex-col items-start gap-retro-xl',
    display: '@container self-stretch',
    lede: 'max-w-[56ch] type-retro-body-l font-semibold text-pretty',
    extra: 'flex flex-wrap items-center gap-retro-l',
  },
  variants: {
    variant: {
      primary: { lede: 'text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TOutlineHeroVariants = VariantsOf<typeof outlineHeroVariants>;

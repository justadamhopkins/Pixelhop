import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const serviceCardVariants = sva({
  slots: ['body', 'header', 'number', 'art', 'footer', 'text'],
  base: {
    body: 'flex grow flex-col justify-between gap-retro-l',
    header: 'flex items-center justify-between gap-retro-xs',
    number: 'type-retro-label-m',
    art: 'grid w-70 max-w-full grow place-items-center self-center *:-rotate-4',
    footer: 'flex items-end justify-between gap-retro-s',
    text: 'type-retro-body font-semibold',
  },
  variants: {
    variant: {
      primary: { number: 'text-retro-ink', text: 'text-retro-ink' },
      accentYellow: { number: 'text-retro-ink', text: 'text-retro-ink' },
      accentPink: { number: 'text-retro-ink', text: 'text-retro-ink' },
      accentBlue: { number: 'text-retro-ink', text: 'text-retro-ink' },
      accentGreen: { number: 'text-retro-ink', text: 'text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TServiceCardVariants = VariantsOf<typeof serviceCardVariants>;

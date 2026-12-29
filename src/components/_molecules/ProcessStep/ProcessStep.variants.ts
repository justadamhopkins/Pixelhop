import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const processStepVariants = sva({
  slots: ['root', 'layout', 'name', 'number', 'body', 'text', 'detail'],
  base: {
    root: 'group @container',
    layout:
      'grid items-center gap-x-retro-l gap-y-retro-2xs px-retro-l py-retro-m @xl:grid-cols-[auto_minmax(0,1fr)] @3xl:px-retro-2xl @3xl:py-retro-xl',
    name: 'flex flex-col items-start gap-retro-2xs motion-safe:transition-transform motion-safe:duration-retro-base motion-safe:ease-retro-spring motion-safe:group-hover:translate-x-3',
    number: 'type-retro-label-m',
    body: 'flex flex-col gap-retro-2xs @xl:items-end @xl:text-right',
    text: 'type-retro-body-l font-bold text-balance',
    detail: 'type-retro-small',
  },
  variants: {
    variant: {
      primary: {
        root: 'bg-retro-surface text-retro-ink',
        number: 'text-retro-ink',
        text: 'text-retro-ink',
        detail: 'text-retro-ink',
      },
      accentYellow: {
        root: 'bg-retro-accent-yellow text-retro-ink',
        number: 'text-retro-ink',
        text: 'text-retro-ink',
        detail: 'text-retro-ink',
      },
      accentInk: {
        root: 'bg-retro-ink text-retro-on-ink',
        number: 'text-retro-on-ink',
        text: 'text-retro-on-ink',
        detail: 'text-retro-on-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TProcessStepVariants = VariantsOf<typeof processStepVariants>;

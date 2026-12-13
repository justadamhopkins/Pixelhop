import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceDetailVariants = sva({
  slots: ['root', 'content', 'text', 'art'],
  base: {
    root: 'grid grow',
    content:
      'flex min-w-0 flex-col items-start justify-between gap-retro-xl p-retro-xl wrap-break-word lg:p-retro-3xl',
    text: 'type-retro-body-l font-semibold',
    art: 'grid place-items-center p-retro-xl max-lg:order-first max-lg:rounded-t-retro-panel-inner max-lg:border-b-retro',
  },
  variants: {
    variant: {
      primary: {
        text: 'text-retro-ink',
        art: 'border-retro-ink bg-retro-surface',
      },
      accentYellow: {
        text: 'text-retro-ink',
        art: 'border-retro-ink bg-retro-surface',
      },
      accentPink: {
        text: 'text-retro-ink',
        art: 'border-retro-ink bg-retro-surface',
      },
      accentBlue: {
        text: 'text-retro-ink',
        art: 'border-retro-ink bg-retro-surface',
      },
      accentGreen: {
        text: 'text-retro-ink',
        art: 'border-retro-ink bg-retro-surface',
      },
    },
    layout: {
      artEnd: {
        root: 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
        art: '*:-rotate-4 lg:rounded-r-retro-panel-inner lg:border-l-retro',
      },
      artStart: {
        root: 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
        art: '*:rotate-4 lg:order-first lg:rounded-l-retro-panel-inner lg:border-r-retro',
      },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'artEnd' },
});

export type TServiceDetailVariants = VariantsOf<typeof serviceDetailVariants>;

import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const serviceDetailVariants = sva({
  slots: ['root', 'content', 'text', 'art'],
  base: {
    root: 'group/service-detail grid grow',
    content:
      'flex min-w-0 flex-col items-start justify-between gap-retro-xl p-retro-xl wrap-break-word @3xl:p-retro-3xl',
    text: 'max-w-[60ch] type-retro-body-l font-semibold text-pretty @3xl:max-w-[30ch]',
    art: 'grid place-items-center p-retro-xl *:w-37.5 group-data-[layout=artEnd]/service-detail:*:-rotate-4 group-data-[layout=artStart]/service-detail:*:rotate-4 @max-3xl:order-first @max-3xl:rounded-t-retro-panel-inner @max-3xl:border-b-retro @3xl:*:w-[min(70%,17.5rem)] group-data-[layout=artEnd]/service-detail:@3xl:rounded-r-retro-panel-inner group-data-[layout=artEnd]/service-detail:@3xl:border-l-retro group-data-[layout=artStart]/service-detail:@3xl:order-first group-data-[layout=artStart]/service-detail:@3xl:rounded-l-retro-panel-inner group-data-[layout=artStart]/service-detail:@3xl:border-r-retro',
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
        root: '@3xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
      },
      artStart: {
        root: '@3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]',
      },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'artEnd' },
});

export type TServiceDetailVariants = VariantsOf<typeof serviceDetailVariants>;

import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const caseStudyVariants = sva({
  slots: [
    'root',
    'media',
    'frame',
    'screen',
    'body',
    'content',
    'description',
    'detail',
    'detailText',
    'sticker',
  ],
  base: {
    root: 'group/case-study flex flex-col',
    media:
      'grid min-w-0 place-items-center rounded-t-retro-panel-inner border-b-retro border-retro-ink px-retro-m py-retro-xl group-data-[variant=accentPink]/case-study:bg-retro-accent-pink group-data-[variant=primary]/case-study:bg-retro-ink @xl:px-retro-2xl @3xl:px-retro-3xl @3xl:py-18',
    frame:
      'w-full min-w-0 -rotate-[1.5deg] motion-safe:transition-transform motion-safe:duration-retro-slow motion-safe:ease-retro-spring motion-safe:group-hover/case-study:scale-101 motion-safe:group-hover/case-study:rotate-0',
    screen: 'relative size-full overflow-hidden',
    body: 'grid min-w-0 wrap-anywhere @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]',
    content:
      'flex min-w-0 flex-col items-start gap-retro-s p-retro-l @3xl:p-retro-xl',
    description: 'type-retro-body font-semibold text-pretty',
    detail:
      'flex min-w-0 flex-col gap-retro-2xs border-t-retro p-retro-l @3xl:border-t-0 @3xl:border-l-retro @3xl:p-retro-xl',
    detailText: 'type-retro-body text-pretty',
    sticker:
      'pointer-events-none absolute -top-retro-2xl right-retro-m z-10 w-24 @3xl:right-retro-2xl @3xl:w-33',
  },
  variants: {
    variant: {
      primary: {
        description: 'text-retro-ink',
        detail: 'border-retro-ink',
        detailText: 'text-retro-ink',
      },
      accentPink: {
        description: 'text-retro-ink',
        detail: 'border-retro-ink',
        detailText: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TCaseStudyVariants = VariantsOf<typeof caseStudyVariants>;

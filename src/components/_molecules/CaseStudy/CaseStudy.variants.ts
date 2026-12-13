import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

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
    root: 'group flex flex-col',
    media:
      'grid min-w-0 place-items-center rounded-t-retro-panel-inner border-b-retro px-retro-m py-retro-xl sm:px-retro-2xl lg:px-retro-3xl lg:py-18',
    frame:
      'min-w-0 -rotate-[1.5deg] motion-safe:transition-transform motion-safe:duration-retro-slow motion-safe:ease-retro-spring motion-safe:group-hover:scale-101 motion-safe:group-hover:rotate-0',
    screen: 'relative aspect-16/10 overflow-hidden',
    body: 'grid min-w-0 wrap-anywhere lg:auto-cols-fr lg:grid-flow-col',
    content:
      'flex min-w-0 flex-col items-start gap-retro-s p-retro-l lg:p-retro-xl',
    description: 'type-retro-body font-semibold',
    detail:
      'flex min-w-0 flex-col gap-retro-2xs border-t-retro p-retro-l lg:border-t-0 lg:border-l-retro lg:p-retro-xl',
    detailText: 'type-retro-body',
    sticker:
      'pointer-events-none absolute -top-retro-2xl right-retro-m z-10 lg:right-retro-2xl',
  },
  variants: {
    variant: {
      primary: {
        media: 'border-retro-ink bg-retro-ink',
        description: 'text-retro-ink',
        detail: 'border-retro-ink',
        detailText: 'text-retro-ink',
      },
      accentPink: {
        media: 'border-retro-ink bg-retro-accent-pink',
        description: 'text-retro-ink',
        detail: 'border-retro-ink',
        detailText: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TCaseStudyVariants = VariantsOf<typeof caseStudyVariants>;

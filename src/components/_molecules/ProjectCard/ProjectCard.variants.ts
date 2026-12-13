import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const projectCardVariants = sva({
  slots: [
    'root',
    'media',
    'frame',
    'screen',
    'body',
    'content',
    'description',
    'meta',
    'sticker',
  ],
  base: {
    root: 'group grid grow',
    media: 'grid min-w-0 place-items-center',
    frame:
      'w-full min-w-0 rotate-2 motion-safe:transition-transform motion-safe:duration-retro-slow motion-safe:ease-retro-spring motion-safe:group-hover:scale-102 motion-safe:group-hover:rotate-0',
    screen: 'relative size-full',
    body: 'flex min-w-0 gap-retro-m',
    content: 'flex min-w-0 flex-col items-start wrap-break-word',
    description: 'type-retro-body font-semibold',
    meta: 'type-retro-small',
    sticker: 'pointer-events-none absolute z-10',
  },
  variants: {
    variant: {
      primary: {
        media: 'bg-retro-accent-pink',
        body: 'border-retro-ink',
        description: 'text-retro-ink',
        meta: 'text-retro-ink',
      },
      accentBlue: {
        media: 'bg-retro-accent-blue',
        body: 'border-retro-ink',
        description: 'text-retro-ink',
        meta: 'text-retro-ink',
      },
    },
    layout: {
      featured: {
        root: 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]',
        media:
          'rounded-t-retro-panel-inner px-retro-l py-retro-xl lg:col-start-2 lg:row-start-1 lg:rounded-none lg:rounded-r-retro-panel-inner lg:px-retro-3xl lg:py-18',
        body: 'flex-col items-start justify-end border-t-retro p-retro-l lg:col-start-1 lg:row-start-1 lg:border-t-0 lg:border-r-retro lg:p-retro-2xl',
        content: 'gap-retro-m',
        sticker:
          '-top-retro-2xl right-retro-m lg:right-auto lg:left-[calc(40.8%-4rem)]',
      },
      compact: {
        media: 'rounded-t-retro-panel-inner p-retro-l',
        body: 'flex-wrap items-center justify-between border-t-retro p-retro-m',
        content: 'gap-retro-2xs',
        sticker: '-top-retro-s right-retro-s',
      },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'featured' },
});

export type TProjectCardVariants = VariantsOf<typeof projectCardVariants>;

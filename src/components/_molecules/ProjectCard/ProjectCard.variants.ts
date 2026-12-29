import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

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
    root: 'group/project-card grid grow',
    media:
      'grid min-w-0 place-items-center group-data-[layout=compact]/project-card:rounded-t-retro-panel-inner group-data-[layout=compact]/project-card:p-retro-l group-data-[layout=featured]/project-card:rounded-t-retro-panel-inner group-data-[layout=featured]/project-card:px-retro-l group-data-[layout=featured]/project-card:py-retro-xl group-data-[variant=accentBlue]/project-card:bg-retro-accent-blue group-data-[variant=primary]/project-card:bg-retro-accent-pink group-data-[layout=featured]/project-card:@3xl:col-start-2 group-data-[layout=featured]/project-card:@3xl:row-start-1 group-data-[layout=featured]/project-card:@3xl:rounded-none group-data-[layout=featured]/project-card:@3xl:rounded-r-retro-panel-inner group-data-[layout=featured]/project-card:@3xl:px-retro-3xl group-data-[layout=featured]/project-card:@3xl:py-18',
    frame:
      'w-full min-w-0 rotate-2 motion-safe:transition-transform motion-safe:duration-retro-slow motion-safe:ease-retro-spring motion-safe:group-hover/project-card:scale-102 motion-safe:group-hover/project-card:rotate-0',
    screen: 'relative size-full',
    body: 'flex min-w-0 gap-retro-m group-data-[layout=compact]/project-card:flex-wrap group-data-[layout=compact]/project-card:items-center group-data-[layout=compact]/project-card:justify-between group-data-[layout=compact]/project-card:border-t-retro group-data-[layout=compact]/project-card:p-retro-m group-data-[layout=featured]/project-card:flex-col group-data-[layout=featured]/project-card:items-start group-data-[layout=featured]/project-card:justify-end group-data-[layout=featured]/project-card:border-t-retro group-data-[layout=featured]/project-card:p-retro-l group-data-[layout=featured]/project-card:@3xl:col-start-1 group-data-[layout=featured]/project-card:@3xl:row-start-1 group-data-[layout=featured]/project-card:@3xl:border-t-0 group-data-[layout=featured]/project-card:@3xl:border-r-retro group-data-[layout=featured]/project-card:@3xl:p-retro-2xl',
    content:
      'flex min-w-0 flex-col items-start wrap-break-word group-data-[layout=compact]/project-card:gap-retro-2xs group-data-[layout=featured]/project-card:gap-retro-m',
    description: 'type-retro-body font-semibold text-pretty',
    meta: 'type-retro-small',
    sticker:
      'pointer-events-none absolute z-10 w-[clamp(6rem,10vw,8.25rem)] rotate-12 group-data-[layout=compact]/project-card:-top-retro-s group-data-[layout=compact]/project-card:right-retro-s group-data-[layout=featured]/project-card:-top-retro-2xl group-data-[layout=featured]/project-card:right-retro-m group-data-[layout=featured]/project-card:@3xl:right-auto group-data-[layout=featured]/project-card:@3xl:left-[calc(40.8%-4rem)] [&_svg]:size-full',
  },
  variants: {
    variant: {
      primary: {
        body: 'border-retro-ink',
        description: 'text-retro-ink',
        meta: 'text-retro-ink',
      },
      accentBlue: {
        body: 'border-retro-ink',
        description: 'text-retro-ink',
        meta: 'text-retro-ink',
      },
    },
    layout: {
      featured: {
        root: '@3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]',
      },
      compact: {},
    },
  },
  defaultVariants: { variant: 'primary', layout: 'featured' },
});

export type TProjectCardVariants = VariantsOf<typeof projectCardVariants>;

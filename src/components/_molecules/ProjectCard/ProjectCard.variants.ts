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
    'cta',
    'label',
    'sticker',
  ],
  base: {
    root: 'grid grow',
    media: 'flex min-w-0 items-center justify-center',
    frame: 'min-w-0 grow',
    screen: 'relative aspect-16/10 overflow-hidden',
    body: 'flex min-w-0 gap-space-m',
    content: 'flex min-w-0 flex-col items-start wrap-break-word',
    description: 'type-body',
    meta: 'type-small font-medium',
    cta: 'flex shrink-0 items-center',
    label: 'type-body font-bold',
    sticker: 'absolute top-3.5 left-3.5 z-10',
  },
  variants: {
    variant: {
      primary: {
        media: 'bg-ink',
        frame: 'shadow-primary',
        body: 'border-ink',
        description: 'text-ink',
        meta: 'text-ink',
        label: 'text-ink',
      },
      accentBlue: {
        media: 'bg-accent-blue',
        frame: 'shadow-ink',
        body: 'border-ink',
        description: 'text-ink',
        meta: 'text-ink',
        label: 'text-ink',
      },
    },
    layout: {
      featured: {
        root: 'md:grid-cols-[1.7fr_1fr]',
        media: 'p-space-m md:p-space-xl',
        frame: 'shadow-lg',
        body: 'flex-col justify-between border-t-3 p-space-m md:border-t-0 md:border-l-3 md:p-space-l',
        content: 'gap-space-s',
        cta: 'justify-between gap-space-s',
      },
      compact: {
        media: 'p-space-s',
        frame: 'shadow-md',
        body: 'items-center justify-between border-t-3 p-space-s',
        content: 'gap-space-2xs',
        label: 'sr-only',
      },
    },
  },
  defaultVariants: { variant: 'primary', layout: 'featured' },
});

export type TProjectCardVariants = VariantsOf<typeof projectCardVariants>;

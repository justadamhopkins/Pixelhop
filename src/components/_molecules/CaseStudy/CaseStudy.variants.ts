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
    root: 'flex grow flex-wrap',
    media:
      'flex min-w-0 grow-17 basis-130 items-center justify-center p-space-m md:p-space-l',
    frame: 'min-w-0 grow shadow-lg',
    screen: 'relative aspect-16/10 overflow-hidden',
    body: 'flex min-w-0 grow-10 basis-90 flex-col gap-space-l p-space-m wrap-anywhere md:p-space-l',
    content: 'flex min-w-0 flex-col items-start gap-space-s',
    description: 'type-body-lg',
    detail: 'flex flex-col gap-space-2xs border-t-3 pt-space-s',
    detailText: 'type-body',
    sticker: 'absolute top-3.5 left-3.5 z-10',
  },
  variants: {
    variant: {
      primary: {
        media: 'bg-ink',
        frame: 'shadow-primary',
        body: 'shadow-[-3px_0_0_var(--color-ink),0_-3px_0_var(--color-ink)]',
        description: 'text-ink',
        detail: 'border-ink',
        detailText: 'text-ink',
      },
      accentPink: {
        media: 'bg-accent-pink',
        frame: 'shadow-ink',
        body: 'shadow-[-3px_0_0_var(--color-ink),0_-3px_0_var(--color-ink)]',
        description: 'text-ink',
        detail: 'border-ink',
        detailText: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TCaseStudyVariants = VariantsOf<typeof caseStudyVariants>;

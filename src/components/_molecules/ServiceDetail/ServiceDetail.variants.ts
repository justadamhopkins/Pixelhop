import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceDetailVariants = sva({
  slots: ['root', 'title', 'body'],
  base: {
    root: 'flex grow flex-wrap',
    title: 'min-w-0 grow-10 basis-85 p-space-m wrap-anywhere md:p-space-l',
    body: 'min-w-0 grow-16 basis-105 p-space-m type-body-lg wrap-anywhere md:p-space-l',
  },
  variants: {
    variant: {
      primary: {
        body: 'text-ink shadow-divider',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TServiceDetailVariants = VariantsOf<typeof serviceDetailVariants>;

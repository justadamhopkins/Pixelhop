import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceDetailVariants = sva({
  slots: ['root', 'title', 'body', 'text'],
  base: {
    root: 'flex grow flex-wrap',
    title:
      'flex min-w-0 grow-10 basis-85 flex-col p-space-m wrap-anywhere md:p-space-l',
    body: 'flex min-w-0 grow-16 basis-105 flex-col p-space-m wrap-anywhere md:p-space-l',
    text: 'type-body-lg',
  },
  variants: {
    variant: {
      primary: {
        // Shadow, not border: panels wrap on card width, and the hidden edge merges with the card border.
        body: 'shadow-[-3px_0_0_var(--color-ink),0_-3px_0_var(--color-ink)]',
        text: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TServiceDetailVariants = VariantsOf<typeof serviceDetailVariants>;

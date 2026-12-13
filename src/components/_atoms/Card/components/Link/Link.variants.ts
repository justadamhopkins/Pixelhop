import { cva } from '@libs/classRecipe/recipe';

export const cardLinkVariants = cva({
  base: 'no-underline after:absolute after:inset-0 after:rounded-retro-panel after:content-[""] focus-visible:outline-none focus-visible:after:focus-ring-retro',
  variants: {},
});

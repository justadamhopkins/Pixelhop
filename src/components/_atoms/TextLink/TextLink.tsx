import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { textLinkRecipe } from './TextLink.variants';

export type TTextLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  VariantsOf<typeof textLinkRecipe> & { className?: never }
>;

export const TextLink = <C extends ElementType = 'a'>({
  as,
  variant,
  children,
  ...rest
}: TTextLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      className={textLinkRecipe({ variant })}
    >
      {children}
    </Component>
  );
};

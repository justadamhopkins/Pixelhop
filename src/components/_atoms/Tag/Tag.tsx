import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { tagRecipe } from './Tag.variants';

export type TTagProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  VariantsOf<typeof tagRecipe> & { className?: never }
>;

export const Tag = <C extends ElementType = 'span'>({
  as,
  variant,
  children,
  ...rest
}: TTagProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={tagRecipe({ variant })}
    >
      {children}
    </Component>
  );
};

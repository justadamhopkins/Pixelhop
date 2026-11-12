import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { tagVariants } from './Tag.variants';

export type TTagProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  VariantsOf<typeof tagVariants> & { className?: never }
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
      className={tagVariants({ variant })}
    >
      {children}
    </Component>
  );
};

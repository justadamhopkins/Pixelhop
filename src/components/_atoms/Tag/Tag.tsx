import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TTagVariants, tagVariants } from './Tag.variants';

export type TTagProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  TTagVariants
>;

export const Tag = <C extends ElementType = 'span'>({
  as,
  variant,
  case: textCase,
  children,
  ...rest
}: TTagProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={tagVariants({ variant, case: textCase })}
    >
      {children}
    </Component>
  );
};

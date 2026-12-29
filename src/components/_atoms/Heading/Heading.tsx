import { type ElementType } from 'react';

import { type TPolymorphicProps } from '@typings/polymorphic';

import { type THeadingVariants, headingVariants } from './Heading.variants';

export type THeadingProps<C extends ElementType = 'h2'> = TPolymorphicProps<
  C,
  THeadingVariants
>;

export const Heading = <C extends ElementType = 'h2'>({
  as,
  variant,
  size,
  children,
  ...rest
}: THeadingProps<C>) => {
  const Component: ElementType = as ?? 'h2';

  return (
    <Component
      {...rest}
      className={headingVariants({ variant, size })}
    >
      {children}
    </Component>
  );
};

import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { headingVariants } from './Heading.variants';

export type THeadingProps<C extends ElementType = 'h2'> = TPolymorphicProps<
  C,
  VariantsOf<typeof headingVariants> & { className?: never }
>;

export const Heading = <C extends ElementType = 'h2'>({
  as,
  variant,
  children,
  ...rest
}: THeadingProps<C>) => {
  const Component: ElementType = as ?? 'h2';

  return (
    <Component
      {...rest}
      className={headingVariants({ variant })}
    >
      {children}
    </Component>
  );
};

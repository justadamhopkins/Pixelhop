import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { eyebrowVariants } from './Eyebrow.variants';

export type TEyebrowProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  VariantsOf<typeof eyebrowVariants> & { className?: never }
>;

export const Eyebrow = <C extends ElementType = 'span'>({
  as,
  variant,
  children,
  ...rest
}: TEyebrowProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={eyebrowVariants({ variant })}
    >
      {children}
    </Component>
  );
};

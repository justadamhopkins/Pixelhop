import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TEyebrowVariants, eyebrowVariants } from './Eyebrow.variants';

export type TEyebrowProps<C extends ElementType = 'span'> = TPolymorphicProps<
  C,
  TEyebrowVariants & { className?: never }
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

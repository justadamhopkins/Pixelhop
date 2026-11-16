import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TContainerVariants,
  containerVariants,
} from './Container.variants';

export type TContainerProps<C extends ElementType = 'div'> = TPolymorphicProps<
  C,
  TContainerVariants
>;

export const Container = <C extends ElementType = 'div'>({
  as,
  variant,
  width,
  children,
  ...rest
}: TContainerProps<C>) => {
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      {...rest}
      className={containerVariants({ variant, width })}
    >
      {children}
    </Component>
  );
};

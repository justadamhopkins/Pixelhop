import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TButtonVariants, buttonVariants } from './Button.variants';

export type TButtonProps<C extends ElementType = 'button'> = TPolymorphicProps<
  C,
  TButtonVariants & { className?: never }
>;

export const Button = <C extends ElementType = 'button'>({
  as,
  variant,
  size,
  children,
  ...rest
}: TButtonProps<C>) => {
  const Component: ElementType = as ?? 'button';

  return (
    <Component
      {...(Component === 'button' && { type: 'button' })}
      {...rest}
      className={buttonVariants({ variant, size })}
    >
      {children}
    </Component>
  );
};

import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { buttonRecipe } from './Button.variants';

export type TButtonProps<C extends ElementType = 'button'> = TPolymorphicProps<
  C,
  VariantsOf<typeof buttonRecipe> & { className?: never }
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
      className={buttonRecipe({ variant, size })}
    >
      {children}
    </Component>
  );
};

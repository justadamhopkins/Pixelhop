import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { navLinkRecipe } from './NavLink.variants';

export type TNavLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  VariantsOf<typeof navLinkRecipe> & {
    isCurrent?: boolean;
    className?: never;
  }
>;

export const NavLink = <C extends ElementType = 'a'>({
  as,
  variant,
  isCurrent,
  children,
  ...rest
}: TNavLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      aria-current={isCurrent ? 'page' : undefined}
      className={navLinkRecipe({ variant })}
    >
      {children}
    </Component>
  );
};

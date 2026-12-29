import { type ElementType } from 'react';

import { type TPolymorphicProps } from '@typings/polymorphic';
import { type TMaybeUndefined } from '@typings/utils';

import { type TNavLinkVariants, navLinkVariants } from './NavLink.variants';

export type TNavLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  TNavLinkVariants & {
    isCurrent?: TMaybeUndefined<boolean>;
  }
>;

export const NavLink = <C extends ElementType = 'a'>({
  as,
  variant,
  size,
  isCurrent,
  children,
  ...rest
}: TNavLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      aria-current={isCurrent ? 'page' : undefined}
      className={navLinkVariants({ variant, size })}
    >
      {children}
    </Component>
  );
};

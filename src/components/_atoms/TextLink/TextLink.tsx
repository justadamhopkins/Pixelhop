import { type VariantsOf } from '@lynstack/class-recipe';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { textLinkVariants } from './TextLink.variants';

export type TTextLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  VariantsOf<typeof textLinkVariants> & { className?: never }
>;

export const TextLink = <C extends ElementType = 'a'>({
  as,
  variant,
  children,
  ...rest
}: TTextLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      className={textLinkVariants({ variant })}
    >
      {children}
    </Component>
  );
};

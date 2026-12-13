import { type TPolymorphicProps } from '@typings/polymorphic';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { type ElementType } from 'react';

import {
  type TOutlineDisplayVariants,
  outlineDisplayVariants,
} from './OutlineDisplay.variants';

export type TOutlineDisplayProps<C extends ElementType = 'p'> =
  TPolymorphicProps<C, TOutlineDisplayVariants & { children: string }>;

export const OutlineDisplay = <C extends ElementType = 'p'>({
  as,
  variant,
  size,
  children,
  ...rest
}: TOutlineDisplayProps<C>) => {
  const Component: ElementType = as ?? 'p';
  const classNames = outlineDisplayVariants({ variant, size });

  return (
    <Component
      {...rest}
      className={classNames.root}
    >
      <VisuallyHidden>{children}</VisuallyHidden>
      <span
        aria-hidden="true"
        className={classNames.echo}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={classNames.echo}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={classNames.word}
      >
        {children}
      </span>
    </Component>
  );
};

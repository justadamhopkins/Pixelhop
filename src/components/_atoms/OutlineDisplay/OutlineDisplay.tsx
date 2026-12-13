import { type TPolymorphicProps } from '@typings/polymorphic';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { type ElementType } from 'react';

import {
  type TOutlineDisplayVariants,
  outlineDisplayVariants,
} from './OutlineDisplay.variants';

export type TOutlineDisplayProps<C extends ElementType = 'p'> =
  TPolymorphicProps<
    C,
    TOutlineDisplayVariants & { text: string; children?: never }
  >;

export const OutlineDisplay = <C extends ElementType = 'p'>({
  as,
  variant,
  size,
  text,
  ...rest
}: TOutlineDisplayProps<C>) => {
  const Component: ElementType = as ?? 'p';
  const classNames = outlineDisplayVariants({ variant, size });

  return (
    <Component
      {...rest}
      className={classNames.root}
    >
      <VisuallyHidden>{text}</VisuallyHidden>
      <span
        aria-hidden="true"
        className={classNames.echo}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={classNames.echo}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={classNames.word}
      >
        {text}
      </span>
    </Component>
  );
};

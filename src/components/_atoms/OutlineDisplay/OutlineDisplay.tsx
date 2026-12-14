import { Icon } from '@atoms/Icon';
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
    TOutlineDisplayVariants & {
      text: string;
      hasMark?: boolean;
      children?: never;
    }
  >;

export const OutlineDisplay = <C extends ElementType = 'p'>({
  as,
  variant,
  size,
  text,
  hasMark = false,
  ...rest
}: TOutlineDisplayProps<C>) => {
  const Component: ElementType = as ?? 'p';
  const classNames = outlineDisplayVariants({ variant, size });
  const markIndex = hasMark ? text.search(/o/i) : -1;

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
        {markIndex === -1 ? (
          text
        ) : (
          <>
            {text.slice(0, markIndex)}
            <span className={classNames.mark}>
              <Icon
                name="bunny-yellow"
                size="inherit"
              />
            </span>
            {text.slice(markIndex + 1)}
          </>
        )}
      </span>
    </Component>
  );
};

import { type ElementType } from 'react';

import { Icon } from '@atoms/Icon';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type TMaybeUndefined } from '@typings/utils';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

import {
  type TOutlineDisplayVariants,
  outlineDisplayVariants,
} from './OutlineDisplay.variants';

export type TOutlineDisplayProps<C extends ElementType = 'p'> =
  TPolymorphicProps<
    C,
    TOutlineDisplayVariants & {
      text: string;
      markCharacter?: TMaybeUndefined<string>;
      children?: never;
    }
  >;

export const OutlineDisplay = <C extends ElementType = 'p'>({
  as,
  variant,
  size,
  text,
  markCharacter,
  ...rest
}: TOutlineDisplayProps<C>) => {
  const Component: ElementType = as ?? 'p';
  const classNames = outlineDisplayVariants({ variant, size });
  const characters = Array.from(text);
  const markIndex = characters.findIndex(
    character => character.toLowerCase() === markCharacter?.toLowerCase(),
  );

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
            {characters.slice(0, markIndex).join('')}
            <span className={classNames.mark}>
              <Icon
                name="bunny-yellow"
                size="inherit"
              />
            </span>
            {characters.slice(markIndex + 1).join('')}
          </>
        )}
      </span>
    </Component>
  );
};

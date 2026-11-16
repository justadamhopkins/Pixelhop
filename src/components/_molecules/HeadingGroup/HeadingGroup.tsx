import { Eyebrow } from '@atoms/Eyebrow';
import { Heading, type THeadingVariants } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type THeadingGroupVariants,
  headingGroupVariants,
} from './HeadingGroup.variants';

export interface IHeadingGroupProps
  extends
    THeadingGroupVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'hgroup'>> {
  eyebrow?: string;
  intro?: string;
  headingId?: string;
  headingAs?: 'h1' | 'h2';
  size?: Extract<NonNullable<THeadingVariants['size']>, 'display' | 'h2'>;
}

export const HeadingGroup = ({
  eyebrow,
  intro,
  headingId,
  headingAs = 'h2',
  size = 'h2',
  variant,
  children,
  ...rest
}: IHeadingGroupProps) => {
  const classNames = headingGroupVariants({ variant });

  return (
    <hgroup
      {...rest}
      className={classNames.root}
    >
      {eyebrow && (
        <Eyebrow
          as="p"
          variant={variant}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={headingId}
        as={headingAs}
        size={size}
        variant={variant}
      >
        {children}
      </Heading>
      {intro && <p className={classNames.intro}>{intro}</p>}
    </hgroup>
  );
};

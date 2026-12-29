'use client';

import { useRef, type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { headRoomVariants, type THeadRoomVariants } from './HeadRoom.variants';
import { useHideOnScroll } from './hooks/useHideOnScroll';

export interface IHeadRoomProps
  extends
    THeadRoomVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'header'>, 'children'>> {}

export const HeadRoom = ({ variant, children }: IHeadRoomProps) => {
  const ref = useRef<HTMLElement>(null);
  const { isHidden, show } = useHideOnScroll(ref);

  return (
    <header
      ref={ref}
      data-hidden={isHidden || undefined}
      onFocus={show}
      className={headRoomVariants({ variant })}
    >
      {children}
    </header>
  );
};

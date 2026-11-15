'use client';

import { Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardClassNames } from '../../ProjectCard';

export type TProjectCardStickerProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Sticker = ({ children, ...rest }: TProjectCardStickerProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Sticker');

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom>{children}</StickerAtom>
    </div>
  );
};

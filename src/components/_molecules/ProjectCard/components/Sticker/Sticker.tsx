'use client';

import { Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCard';
import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardStickerProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Sticker = ({ children, ...rest }: TProjectCardStickerProps) => {
  const { variant, layout } = useProjectCardContext('ProjectCard.Sticker');
  const classNames = projectCardVariants({ variant, layout });

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom>{children}</StickerAtom>
    </div>
  );
};

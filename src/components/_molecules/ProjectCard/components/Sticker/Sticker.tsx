'use client';

import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> &
  Pick<IStickerProps, 'children'>;

export const Sticker = ({ children, ...rest }: TProjectCardStickerProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Sticker');
  const classNames = projectCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom>{children}</StickerAtom>
    </div>
  );
};

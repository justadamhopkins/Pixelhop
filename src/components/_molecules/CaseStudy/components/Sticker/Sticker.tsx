'use client';

import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export type TCaseStudyStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> &
  Pick<IStickerProps, 'children'>;

export const Sticker = ({ children, ...rest }: TCaseStudyStickerProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Sticker');
  const classNames = caseStudyVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom>{children}</StickerAtom>
    </div>
  );
};

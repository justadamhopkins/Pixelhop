import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> &
  Pick<IStickerProps, 'children'>;

export const Sticker = ({ children, ...rest }: TCaseStudyStickerProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom>{children}</StickerAtom>
    </div>
  );
};

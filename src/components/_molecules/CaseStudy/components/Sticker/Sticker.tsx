import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> &
  Pick<IStickerProps, 'label' | 'variant' | 'layout'>;

export const Sticker = ({
  label,
  variant,
  layout,
  ...rest
}: TCaseStudyStickerProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <StickerAtom
        label={label}
        variant={variant}
        layout={layout}
      />
    </div>
  );
};

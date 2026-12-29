import { type ComponentPropsWithoutRef } from 'react';

import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> &
  Pick<IStickerProps, 'label' | 'variant' | 'layout' | 'tilt'>;

export const Sticker = ({
  label,
  variant,
  layout,
  tilt,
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
        tilt={tilt}
      />
    </div>
  );
};

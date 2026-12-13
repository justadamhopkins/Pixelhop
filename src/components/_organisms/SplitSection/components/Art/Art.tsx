import { Stage } from '@atoms/Stage';
import { Sticker } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { Children, type ComponentPropsWithoutRef, isValidElement } from 'react';

export type TSplitSectionArtProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Art = ({ children }: TSplitSectionArtProps) => {
  const parts = Children.toArray(children);
  const isSticker = (part: (typeof parts)[number]) =>
    isValidElement(part) && part.type === Sticker;

  return (
    <div className="relative">
      <Stage
        variant="accentBlue"
        hasDots={true}
      >
        {parts.filter(part => !isSticker(part))}
      </Stage>
      <div className="absolute bottom-7 -left-2 sm:-left-6">
        {parts.filter(isSticker)}
      </div>
    </div>
  );
};

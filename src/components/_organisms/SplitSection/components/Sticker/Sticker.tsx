import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';

export type TSplitSectionStickerProps = IStickerProps;

export const Sticker = (props: TSplitSectionStickerProps) => (
  <div className="absolute bottom-7 -left-2 sm:-left-6">
    <StickerAtom {...props} />
  </div>
);

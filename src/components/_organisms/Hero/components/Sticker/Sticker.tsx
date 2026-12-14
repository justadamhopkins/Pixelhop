import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';

export type THeroStickerProps = IStickerProps;

export const Sticker = (props: THeroStickerProps) => (
  <div className="absolute right-[-6px] bottom-7 sm:right-[-18px]">
    <StickerAtom {...props} />
  </div>
);

import { type IStickerProps, Sticker as StickerAtom } from '@atoms/Sticker';

export type THeroStickerProps = IStickerProps;

export const Sticker = (props: THeroStickerProps) => (
  <div className="pointer-events-none absolute right-[-6px] bottom-7 lg:right-[-18px]">
    <StickerAtom {...props} />
  </div>
);

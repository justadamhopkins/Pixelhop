import { type stickerVariants } from '../Sticker.variants';

export interface IStickerLayoutProps {
  classNames: ReturnType<typeof stickerVariants>;
  children: string;
}

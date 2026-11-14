import { IconBase, type IIconGlyphProps } from '../IconBase';

export const CloseIcon = (props: IIconGlyphProps) => (
  <IconBase
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="square"
  >
    <path d="M5 5l14 14M19 5L5 19" />
  </IconBase>
);

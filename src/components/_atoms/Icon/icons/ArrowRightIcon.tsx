import { IconBase, type IIconGlyphProps } from '../IconBase';

export const ArrowRightIcon = (props: IIconGlyphProps) => (
  <IconBase
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="square"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </IconBase>
);

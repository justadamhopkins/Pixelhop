import { IconBase, type IIconGlyphProps } from '../IconBase';

export const ArrowUpRightIcon = (props: IIconGlyphProps) => (
  <IconBase
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="square"
  >
    <path d="M6 18L18 6M8 6h10v10" />
  </IconBase>
);

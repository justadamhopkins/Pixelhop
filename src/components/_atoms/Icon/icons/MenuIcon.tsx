import { IconBase, type IIconGlyphProps } from '../IconBase';

export const MenuIcon = (props: IIconGlyphProps) => (
  <IconBase
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="square"
  >
    <path d="M3 6h18M3 12h18M3 18h18" />
  </IconBase>
);

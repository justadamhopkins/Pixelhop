import { IconBase, type IIconGlyphProps } from '../IconBase';

/** Points right, and down below the `md` breakpoint. */
export const ProcessArrowIcon = (props: IIconGlyphProps) => (
  <IconBase
    {...props}
    turn="belowMd"
    viewBox="0 -1 54 34"
    fill="none"
    stroke="currentColor"
    strokeWidth={7}
  >
    <path d="M0 16h40" />
    <path
      d="M30 2l18 14-18 14"
      strokeLinejoin="miter"
    />
  </IconBase>
);

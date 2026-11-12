import { cx } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';
import { LuArrowRight, LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';

import { iconVariants } from './Icon.variants';

const LINE_ICONS = {
  'arrow-right': LuArrowRight,
  'arrow-up-right': LuArrowUpRight,
  menu: LuMenu,
  close: LuX,
};

const SYSTEM_ICONS = {
  'ai-native': {
    viewBox: '0 0 7 7',
    d: 'M3 0h1v2H3zM2 2h3v1H2zM0 3h7v1H0zM2 4h3v1H2zM3 5h1v2H3z',
  },
  'fast-turnaround': {
    viewBox: '0 0 7 7',
    d: 'M4 0h2v1H4zM3 1h2v1H3zM2 2h2v1H2zM1 3h5v1H1zM3 4h2v1H3zM2 5h2v1H2zM1 6h2v1H1z',
  },
  'direct-to-team': {
    viewBox: '0 0 7 7',
    d: 'M0 0h7v5H0zM1 2h1v1H1zM3 2h1v1H3zM5 2h1v1H5zM1 5h2v1H1zM1 6h1v1H1z',
  },
  'attention-to-detail': {
    viewBox: '0 0 7 7',
    d: 'M1 0h3v1H1zM0 1h1v3H0zM4 1h1v3H4zM1 4h3v1H1zM4 4h1v1H4zM5 5h1v1H5zM6 6h1v1H6z',
  },
  quote: {
    viewBox: '0 0 8 6',
    d: 'M0 0h3v3H0zM1 3h2v1H1zM0 4h2v2H0zM5 0h3v3H5zM6 3h2v1H6zM5 4h2v2H5z',
  },
};

export type TIconName =
  keyof typeof LINE_ICONS | keyof typeof SYSTEM_ICONS | 'process-arrow';

export interface IIconProps extends VariantsOf<typeof iconVariants> {
  name: TIconName;
  label?: string;
}

export const Icon = ({ name, label, variant, size }: IIconProps) => {
  const className = iconVariants({ variant, size });
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  if (name === 'process-arrow') {
    return (
      <svg
        {...ariaProps}
        viewBox="0 -1 54 34"
        fill="none"
        stroke="currentColor"
        strokeWidth={7}
        className={cx(className, 'max-md:rotate-90')}
      >
        <path d="M0 16h40" />
        <path
          d="M30 2l18 14-18 14"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  if (name in SYSTEM_ICONS) {
    const { viewBox, d } = SYSTEM_ICONS[name as keyof typeof SYSTEM_ICONS];
    return (
      <svg
        {...ariaProps}
        viewBox={viewBox}
        fill="currentColor"
        shapeRendering="crispEdges"
        fillRule="evenodd"
        className={className}
      >
        <path d={d} />
      </svg>
    );
  }

  const LineIcon = LINE_ICONS[name as keyof typeof LINE_ICONS];
  return (
    <LineIcon
      {...ariaProps}
      strokeWidth={3}
      strokeLinecap="square"
      className={className}
    />
  );
};

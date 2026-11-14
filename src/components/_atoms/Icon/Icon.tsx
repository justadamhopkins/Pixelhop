import { type ComponentType } from 'react';

import { type IIconGlyphProps } from './IconBase';
import {
  AiNativeIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  AttentionToDetailIcon,
  CloseIcon,
  DirectToTeamIcon,
  FastTurnaroundIcon,
  MenuIcon,
  ProcessArrowIcon,
  QuoteIcon,
} from './icons';

const ICONS = {
  'ai-native': AiNativeIcon,
  'arrow-right': ArrowRightIcon,
  'arrow-up-right': ArrowUpRightIcon,
  'attention-to-detail': AttentionToDetailIcon,
  close: CloseIcon,
  'direct-to-team': DirectToTeamIcon,
  'fast-turnaround': FastTurnaroundIcon,
  menu: MenuIcon,
  'process-arrow': ProcessArrowIcon,
  quote: QuoteIcon,
} satisfies Record<string, ComponentType<IIconGlyphProps>>;

export type TIconName = keyof typeof ICONS;

export interface IIconProps extends IIconGlyphProps {
  name: TIconName;
}

/** Looks an icon up by name. Import a glyph from `./icons` directly to skip the lookup. */
export const Icon = ({ name, ...rest }: IIconProps) => {
  const Glyph = ICONS[name];

  return <Glyph {...rest} />;
};

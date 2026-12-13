import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { type TIconVariants, iconVariants } from './Icon.variants';
import AiNative from './icons/ai-native.inline.svg';
import ArrowRight from './icons/arrow-right.inline.svg';
import ArrowUpRight from './icons/arrow-up-right.inline.svg';
import AttentionToDetail from './icons/attention-to-detail.inline.svg';
import BunnyPink from './icons/bunny-pink.inline.svg';
import BunnyTeal from './icons/bunny-teal.inline.svg';
import BunnyYellow from './icons/bunny-yellow.inline.svg';
import Close from './icons/close.inline.svg';
import DirectToTeam from './icons/direct-to-team.inline.svg';
import Error from './icons/error.inline.svg';
import FastTurnaround from './icons/fast-turnaround.inline.svg';
import LogoPixel from './icons/logo-pixel.inline.svg';
import LogoRingBadge from './icons/logo-ring-badge.inline.svg';
import LogoSpeechBubble from './icons/logo-speech-bubble.inline.svg';
import Menu from './icons/menu.inline.svg';
import ProcessArrow from './icons/process-arrow.inline.svg';
import Quote from './icons/quote.inline.svg';
import StickerRing from './icons/sticker-ring.inline.svg';
import StickerRound from './icons/sticker-round.inline.svg';
import WebsiteDesign from './icons/website-design.inline.svg';

const INLINE_ICON_MAP = {
  'ai-native': AiNative,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'attention-to-detail': AttentionToDetail,
  'bunny-pink': BunnyPink,
  'bunny-teal': BunnyTeal,
  'bunny-yellow': BunnyYellow,
  close: Close,
  'direct-to-team': DirectToTeam,
  error: Error,
  'fast-turnaround': FastTurnaround,
  'logo-pixel': LogoPixel,
  'logo-ring-badge': LogoRingBadge,
  'logo-speech-bubble': LogoSpeechBubble,
  menu: Menu,
  'process-arrow': ProcessArrow,
  quote: Quote,
  'sticker-ring': StickerRing,
  'sticker-round': StickerRound,
  'website-design': WebsiteDesign,
};

export type TIconName = keyof typeof INLINE_ICON_MAP;

export const ICON_NAMES = Object.keys(INLINE_ICON_MAP) as TIconName[];

export interface IIconProps
  extends TIconVariants, TWithoutClassName<ComponentPropsWithoutRef<'svg'>> {
  name: TIconName;
  /** Accessible name. Without it the icon is hidden from assistive tech. */
  label?: string;
}

export const Icon = ({ name, label, size, ...rest }: IIconProps) => {
  const IconComponent = INLINE_ICON_MAP[name];
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  return (
    <IconComponent
      {...ariaProps}
      {...rest}
      className={iconVariants({ size })}
    />
  );
};

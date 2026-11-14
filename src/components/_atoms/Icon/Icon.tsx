import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { type TIconVariants, iconVariants } from './Icon.variants';
import AiNative from './icons/ai-native.inline.svg';
import ArrowRight from './icons/arrow-right.inline.svg';
import ArrowUpRight from './icons/arrow-up-right.inline.svg';
import AttentionToDetail from './icons/attention-to-detail.inline.svg';
import Close from './icons/close.inline.svg';
import DirectToTeam from './icons/direct-to-team.inline.svg';
import FastTurnaround from './icons/fast-turnaround.inline.svg';
import Menu from './icons/menu.inline.svg';
import ProcessArrow from './icons/process-arrow.inline.svg';
import Quote from './icons/quote.inline.svg';

const INLINE_ICON_MAP = {
  'ai-native': AiNative,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'attention-to-detail': AttentionToDetail,
  close: Close,
  'direct-to-team': DirectToTeam,
  'fast-turnaround': FastTurnaround,
  menu: Menu,
  'process-arrow': ProcessArrow,
  quote: Quote,
};

export type TIconName = keyof typeof INLINE_ICON_MAP;

export const ICON_NAMES = Object.keys(INLINE_ICON_MAP) as TIconName[];

export interface IIconProps
  extends
    Omit<TIconVariants, 'turn'>,
    TWithoutClassName<ComponentPropsWithoutRef<'svg'>> {
  name: TIconName;
  /** Accessible name. Without it the icon is hidden from assistive tech. */
  label?: string;
}

export const Icon = ({ name, label, variant, size, ...rest }: IIconProps) => {
  const IconComponent = INLINE_ICON_MAP[name];
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };
  // The process arrow points down once steps stack below `md`.
  const turn = name === 'process-arrow' ? 'belowMd' : 'none';

  return (
    <IconComponent
      {...ariaProps}
      {...rest}
      className={iconVariants({ variant, size, turn })}
    />
  );
};

import { type MODULE_TYPE } from '@features/page/constants';
import { type TAccent, type TModuleBase } from '@features/page/types';
import { type ITileHeroProps, TileHero } from '@organisms/TileHero';

const heroVariantMap = {
  yellow: 'onPrimary',
  pink: 'accentPink',
  blue: 'accentBlue',
} as const satisfies Record<TAccent, ITileHeroProps['variant']>;

export type TTextHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TEXT_HERO;
  title: string;
  highlight?: string;
  intro?: string;
  tilePattern?: ITileHeroProps['pattern'];
};

export const TextHeroModule = ({
  anchorId,
  appearance,
  title,
  highlight,
  intro,
  tilePattern,
}: TTextHeroModuleData) => (
  <TileHero
    id={anchorId}
    variant={heroVariantMap[appearance?.accent ?? 'pink']}
    intro={intro}
    pattern={tilePattern}
    word={[title, highlight].filter(Boolean).join(' ')}
  />
);

import { type MODULE_TYPE } from '@features/page/constants';
import { type TAccent, type TModuleBase } from '@features/page/types';
import { OutlineHero, type IOutlineHeroProps } from '@organisms/OutlineHero';

const heroVariantMap = {
  yellow: 'accentGreen',
  pink: 'accentPink',
  blue: 'accentBlue',
} as const satisfies Record<TAccent, IOutlineHeroProps['variant']>;

export type TOutlineHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.OUTLINE_HERO;
  title: string;
  intro?: string;
};

export const OutlineHeroModule = ({
  anchorId,
  appearance,
  title,
  intro,
}: TOutlineHeroModuleData) => (
  <OutlineHero
    id={anchorId}
    variant={heroVariantMap[appearance?.accent ?? 'yellow']}
    size={title.length > 8 ? 'fillLong' : 'fill'}
    text={title}
    markCharacter="o"
    lede={intro}
  />
);

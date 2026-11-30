import { type MODULE_TYPE } from '@features/page/constants';
import { type TAccent, type TModuleBase } from '@features/page/types';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { type ITextHeroProps, TextHero } from '@organisms/TextHero';

const heroVariantMap = {
  yellow: 'onPrimary',
  pink: 'accentPink',
  blue: 'accentBlue',
} as const satisfies Record<TAccent, ITextHeroProps['variant']>;

export type TTextHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TEXT_HERO;
  title: string;
  highlight?: string;
  intro?: string;
};

export const TextHeroModule = ({
  anchorId,
  appearance,
  title,
  highlight,
  intro,
}: TTextHeroModuleData) => (
  <TextHero
    id={anchorId}
    variant={heroVariantMap[appearance?.accent ?? 'pink']}
    intro={intro}
    title={
      <HighlightTitle
        title={title}
        highlight={highlight}
        variant="secondary"
        layout="block"
      />
    }
  />
);

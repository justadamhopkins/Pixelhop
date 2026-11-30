import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { TextHero } from '@organisms/TextHero';

export type TTextHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TEXT_HERO;
  title: string;
  highlight?: string;
  intro?: string;
};

export const TextHeroModule = ({
  anchorId,
  title,
  highlight,
  intro,
}: TTextHeroModuleData) => (
  <TextHero
    id={anchorId}
    variant="accentPink"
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

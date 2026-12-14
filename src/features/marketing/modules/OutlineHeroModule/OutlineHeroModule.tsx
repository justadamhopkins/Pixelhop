import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { OutlineHero } from '@organisms/OutlineHero';

export type TOutlineHeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.OUTLINE_HERO;
  title: string;
  intro?: string;
};

export const OutlineHeroModule = ({
  anchorId,
  title,
  intro,
}: TOutlineHeroModuleData) => (
  <OutlineHero
    id={anchorId}
    variant="accentGreen"
    size="fill"
    text={title}
    markCharacter="o"
    lede={intro}
  />
);

import { type TOutlineHeroModuleData } from '@features/marketing/modules/OutlineHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createOutlineHeroModule = (): TOutlineHeroModuleData => ({
  type: MODULE_TYPE.OUTLINE_HERO,
  _key: 'hero',
  title: 'About us',
  intro:
    'An AI-native studio that designs and builds websites and applications. You work directly with the person building yours.',
});

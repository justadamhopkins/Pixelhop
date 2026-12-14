import { type TOutlineHeroModuleData } from '@features/marketing/modules/OutlineHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createOutlineHeroModule = (): TOutlineHeroModuleData => ({
  type: MODULE_TYPE.OUTLINE_HERO,
  _key: 'hero',
  title: 'About us',
  intro: 'An AI-native web studio. You deal with whoever does the work.',
});

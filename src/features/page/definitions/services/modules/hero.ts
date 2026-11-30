import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createTextHeroModule = (): TTextHeroModuleData => ({
  type: MODULE_TYPE.TEXT_HERO,
  _key: 'hero',
  appearance: { accent: 'blue' },
  title: 'Our',
  highlight: 'craft',
  intro:
    'Everything a small business needs to launch online or rebrand, from one studio.',
});

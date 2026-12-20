import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createTextHeroModule = (): TTextHeroModuleData => ({
  type: MODULE_TYPE.TEXT_HERO,
  _key: 'hero',
  title: 'Our',
  highlight: 'craft',
  intro:
    'Everything you need to get online or refresh your look: design, build, branding and care after launch, all from one studio. Every project is scoped to your budget.',
});

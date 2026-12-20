import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createTextHeroModule = (): TTextHeroModuleData => ({
  type: MODULE_TYPE.TEXT_HERO,
  _key: 'hero',
  appearance: { accent: 'pink' },
  title: 'Our',
  highlight: 'work',
  tilePattern: [
    ['primary', 'secondary', 'primary'],
    ['secondary', 'primary', 'primary', 'secondary'],
  ],
  intro:
    'Projects for people launching something new, rebranding or replacing something dated. Each is designed and built using AI workflows by the person you speak to, from the first call to launch day.',
});

import { type IHeroModuleData } from '@features/marketing/modules/HeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createHeroModule = (): IHeroModuleData => ({
  type: MODULE_TYPE.HERO,
  _key: 'hero',
  label: 'AI-native web studio',
  title: 'Your first proper website.',
  highlight: 'Built right.',
  intro:
    'An AI-native studio helping small businesses launch and rebrand, working directly with you, no layers in between.',
  primaryAction: { label: 'Start your project', href: '/contact' },
  secondaryAction: { label: 'See our work', href: '/work' },
  tiles: [
    { number: '01', title: 'Website design', href: '/services' },
    { number: '02', title: 'Website development', href: '/services' },
    { number: '03', title: 'Branding and rebrands', href: '/services' },
    { number: '04', title: 'Care and updates', href: '/services' },
  ],
});

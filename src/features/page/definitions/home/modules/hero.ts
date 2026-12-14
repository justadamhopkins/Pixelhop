import { type THeroModuleData } from '@features/marketing/modules/HeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createHeroModule = (): THeroModuleData => ({
  type: MODULE_TYPE.HERO,
  _key: 'hero',
  title: 'Your first proper website.',
  highlight: 'Built right.',
  intro:
    'An AI-native studio helping businesses launch and rebrand, working directly with you, no layers in between. We use current AI tools, so your site goes live sooner.',
  primaryAction: { label: 'Start your project', href: '/contact' },
  secondaryAction: { label: 'See our work', href: '/work' },
  badge: { icon: 'BUILT_RIGHT', label: 'Built right, built fast' },
  sticker: 'AI-native',
  image: {
    src: '/images/work/speech-hoppy.webp',
    alt: 'Two children stretching pink slime at a classroom table',
    width: 1379,
    height: 920,
  },
});

import { type THeroModuleData } from '@features/marketing/modules/HeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createHeroModule = (): THeroModuleData => ({
  type: MODULE_TYPE.HERO,
  _key: 'hero',
  title: 'Your next project.',
  highlight: 'Built right.',
  intro:
    "We're a digital design studio building websites and applications, whether you're launching for the first time, selling online or need something custom. You work directly with the person building it, and AI workflows get you live sooner. Projects start from £1,000.",
  primaryAction: { label: 'Start your project', href: '/contact' },
  secondaryAction: { label: 'See our work', href: '/work' },
  badge: { icon: 'BUILT_RIGHT', label: 'Built right, built fast' },
  sticker: 'AI-native',
  image: {
    src: '/images/work/speech-hoppy.webp',
    alt: '',
    width: 1379,
    height: 920,
  },
});

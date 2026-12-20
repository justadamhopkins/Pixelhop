import { type THeroModuleData } from '@features/marketing/modules/HeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createHeroModule = (): THeroModuleData => ({
  type: MODULE_TYPE.HERO,
  _key: 'hero',
  title: 'Your next project',
  highlightPrefix: 'built',
  highlights: ['right', 'fast', 'to last'],
  intro:
    "We're a digital design studio building websites and applications, whether you're launching for the first time, selling online or need something custom. You'll work one-to-one with the person building your project, while our AI workflows help get you live sooner. Projects start from £1,000.",
  primaryAction: { label: 'Start your project', href: '/contact' },
  secondaryAction: { label: 'See our work', href: '/work' },
  badge: { icon: 'BUILT_RIGHT', label: 'Built right, built fast' },
  sticker: 'AI-native',
  art: 'BLOCKS',
});

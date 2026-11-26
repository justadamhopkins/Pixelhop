import { MODULE_TYPE } from '@features/page/constants';
import { type TFeaturedWorkModuleData } from '@features/work/modules/FeaturedWorkModule';

export const createFeaturedWorkModule = (): TFeaturedWorkModuleData => ({
  type: MODULE_TYPE.FEATURED_WORK,
  _key: 'featured-work',
  eyebrow: '03 Featured work',
  title: 'Our latest project',
  projects: [
    {
      slug: 'speech-hoppy',
      tag: 'Web design',
      title: 'Speech Hoppy',
      description: '[One line on the project and what we built]',
      sticker: 'Launching soon',
      href: '/work',
      ctaLabel: 'View project',
      image: {
        src: '/images/work/speech-hoppy.webp',
        alt: 'Two children stretching pink slime at a classroom table',
        width: 1379,
        height: 920,
      },
    },
  ],
  footerAction: { label: 'See all work', href: '/work' },
});

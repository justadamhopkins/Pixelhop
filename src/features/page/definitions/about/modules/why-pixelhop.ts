import { type TWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createWhyPixelhopModule = (): TWhyPixelhopModuleData => ({
  type: MODULE_TYPE.WHY_PIXELHOP,
  _key: 'why-pixelhop',
  title: 'Why work with us',
  reasons: [
    {
      title: 'AI-native',
      text: 'AI workflows speed up the work. We check every detail ourselves, so nothing gets cut.',
    },
    {
      title: 'Fast turnaround',
      text: 'Less waiting between your first chat and launch day, without rushing the parts that matter.',
    },
    {
      title: 'Direct to the builder',
      text: 'You talk to whoever does the build. No account managers, no hand-offs.',
    },
    {
      title: 'Attention to detail',
      text: 'Spacing, load speed, how it reads on a phone. The small things that make it feel right.',
    },
  ],
});

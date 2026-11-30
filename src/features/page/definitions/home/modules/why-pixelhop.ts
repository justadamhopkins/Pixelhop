import { type TWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createWhyPixelhopModule = (): TWhyPixelhopModuleData => ({
  type: MODULE_TYPE.WHY_PIXELHOP,
  _key: 'why-pixelhop',
  eyebrow: 'Why Pixelhop',
  title: "Four ways we're different",
  reasons: [
    {
      icon: 'AI_NATIVE',
      title: 'AI-native',
      text: "We design and build with current AI tools. That's how we move quickly without cutting corners.",
    },
    {
      icon: 'FAST_TURNAROUND',
      title: 'Fast turnaround',
      text: 'Less waiting between your first chat and launch day.',
    },
    {
      icon: 'DIRECT_TO_TEAM',
      title: 'Direct to the team',
      text: 'You talk to the person building your site. No account managers, no hand-offs.',
    },
    {
      icon: 'ATTENTION_TO_DETAIL',
      title: 'Attention to detail',
      text: 'Spacing, load speed, how it reads on a phone. We sweat the small things.',
    },
  ],
});

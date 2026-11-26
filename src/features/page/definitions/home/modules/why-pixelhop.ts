import { type TWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createWhyPixelhopModule = (): TWhyPixelhopModuleData => ({
  type: MODULE_TYPE.WHY_PIXELHOP,
  _key: 'why-pixelhop',
  eyebrow: '01 Why Pixelhop',
  title: "Four ways we're different",
  reasons: [
    {
      icon: 'AI_NATIVE',
      title: 'AI-native',
      text: 'We work with the latest AI tools and technology.',
    },
    {
      icon: 'FAST_TURNAROUND',
      title: 'Fast turnaround',
      text: 'We turn work around fast.',
    },
    {
      icon: 'DIRECT_TO_TEAM',
      title: 'Direct to the team',
      text: 'You work with the people doing the work. No layers of bureaucracy.',
    },
    {
      icon: 'ATTENTION_TO_DETAIL',
      title: 'Attention to detail',
      text: 'We pay close attention to every detail.',
    },
  ],
});

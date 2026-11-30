import { MODULE_TYPE } from '@features/page/constants';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';

export const createHowWeWorkModule = (): THowWeWorkModuleData => ({
  type: MODULE_TYPE.HOW_WE_WORK,
  _key: 'how-we-work',
  anchorId: 'process',
  appearance: { accent: 'blue' },
  eyebrow: 'How we work',
  title: 'Four steps to launch',
  note: 'Fast turnaround',
  steps: [
    {
      number: '01',
      title: 'Chat',
      text: 'Tell us about your business and what you need.',
    },
    {
      number: '02',
      title: 'Design',
      text: 'We design your site and shape it with you.',
    },
    {
      number: '03',
      title: 'Build',
      text: 'We build it with AI-native tools.',
    },
    {
      number: '04',
      title: 'Launch',
      text: 'Your new site goes live.',
    },
  ],
});

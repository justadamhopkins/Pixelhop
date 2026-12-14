import { MODULE_TYPE } from '@features/page/constants';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';

export const createHowWeWorkModule = (): THowWeWorkModuleData => ({
  type: MODULE_TYPE.HOW_WE_WORK,
  _key: 'how-we-work',
  title: 'Chat to launch',
  note: 'Fast turnaround: chat to launch in [X] weeks',
  steps: [
    {
      title: 'Chat',
      text: 'Tell us about your business and what you need.',
    },
    {
      title: 'Design',
      text: 'We design your site and shape it with you.',
    },
    {
      title: 'Build',
      text: 'We build it. You see it as it goes.',
    },
    { title: 'Launch', text: 'Your new site goes live.' },
  ],
});

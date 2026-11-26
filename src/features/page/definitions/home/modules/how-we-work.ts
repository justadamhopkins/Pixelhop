import { MODULE_TYPE } from '@features/page/constants';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';

export const createHowWeWorkModule = (): THowWeWorkModuleData => ({
  type: MODULE_TYPE.HOW_WE_WORK,
  _key: 'how-we-work',
  eyebrow: '04 How we work',
  title: 'Four steps to launch',
  note: 'Fast turnaround: chat to launch in [X] weeks',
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
      text: 'We build it with the latest tools.',
    },
    { number: '04', title: 'Launch', text: 'Your new site goes live.' },
  ],
});

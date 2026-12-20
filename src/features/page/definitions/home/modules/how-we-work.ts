import { MODULE_TYPE } from '@features/page/constants';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';

export const createHowWeWorkModule = (): THowWeWorkModuleData => ({
  type: MODULE_TYPE.HOW_WE_WORK,
  _key: 'how-we-work',
  title: 'Chat to launch',
  note: 'You talk to the person doing the work at every step',
  steps: [
    {
      title: 'Chat',
      text: 'Tell us about your business, who it serves and what you need it to do.',
    },
    {
      title: 'Design',
      text: 'We design it and shape it with you until it feels right.',
    },
    {
      title: 'Build',
      text: 'We build it, and you see progress as it goes.',
    },
    {
      title: 'Launch',
      text: "You go live, and we're here if you need us after.",
    },
  ],
});

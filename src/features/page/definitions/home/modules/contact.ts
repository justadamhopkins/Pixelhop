import { type IContactModuleData } from '@features/marketing/modules/ContactModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createContactModule = (): IContactModuleData => ({
  type: MODULE_TYPE.CONTACT,
  _key: 'contact',
  anchorId: 'contact',
  eyebrow: '06 Contact',
  title: 'Got a project?',
  highlight: "Let's talk.",
  intro:
    "Tell us about your business and what you need. You'll talk directly with the people who build your site.",
  action: { label: 'Start your project', href: '/contact' },
  email: { label: 'hello@pixelhop.example', address: 'hello@pixelhop.example' },
});

import { type TContactFormModuleData } from '@features/contact/modules/ContactFormModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createContactFormModule = (): TContactFormModuleData => ({
  type: MODULE_TYPE.CONTACT_FORM,
  _key: 'contact-form',
  title: 'Project details',
  requiredNote: 'All fields required unless marked optional',
  needHint: 'Choose one. Not sure yet is fine.',
  messageHint:
    'What does your business do, what do you want to build, and do you have a budget in mind?',
  sendLabel: 'Send enquiry',
  privacyNote: 'We only use your details to reply to you.',
  failed: {
    title: "Your enquiry didn't send",
    body: 'Your answers are still here. Check your connection, then press Send enquiry again.',
  },
  sent: {
    title: "Thanks. We've got it.",
    lede: "We'll reply by email. Here's what happens next.",
    steps: [
      {
        lead: 'Chat.',
        text: 'We have a chat about your business, who it serves and what you need it to do.',
      },
      {
        lead: 'Design.',
        text: 'We design it and shape it with you until it feels right.',
      },
      { lead: 'Build.', text: 'We build it, and you see progress as it goes.' },
      {
        lead: 'Launch.',
        text: "You go live, and we're here if you need us after.",
      },
    ],
    primaryAction: { label: 'See our latest project', href: '/work' },
    secondaryAction: { label: 'See how we work', href: '/services' },
  },
});

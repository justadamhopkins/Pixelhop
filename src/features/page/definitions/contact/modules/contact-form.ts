import { type TContactFormModuleData } from '@features/contact/modules/ContactFormModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createContactFormModule = (): TContactFormModuleData => ({
  type: MODULE_TYPE.CONTACT_FORM,
  _key: 'contact-form',
  title: 'Project details',
  requiredNote: 'All fields required unless marked optional',
  needHint: 'Choose one. Not sure yet is fine.',
  messageHint:
    'What does your business do, and what should the new site help with?',
  sendLabel: 'Send enquiry',
  privacyNote: 'We only use your details to reply to you.',
  failed: {
    title: "Your enquiry didn't send",
    body: 'Your answers are still here. Check your connection, then press Send enquiry again.',
  },
  sent: {
    title: "Thanks. We've got it.",
    lede: "We'll reply by email within [reply time]. Here's what happens next.",
    steps: [
      {
        lead: 'Chat.',
        text: 'We have a chat about your business and what you need.',
      },
      { lead: 'Design.', text: 'We design your site and shape it with you.' },
      { lead: 'Build.', text: 'We build it. You see it as it goes.' },
      { lead: 'Launch.', text: 'Your new site goes live.' },
    ],
    primaryAction: { label: 'See our latest project', href: '/work' },
    secondaryAction: { label: 'See how we work', href: '/services' },
  },
});

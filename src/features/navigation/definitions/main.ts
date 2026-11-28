import { type TNavigation } from '../types';

export const MAIN_NAVIGATION: TNavigation = {
  label: 'Main',
  links: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
  ],
  action: { label: 'Get in touch', href: '/contact' },
};

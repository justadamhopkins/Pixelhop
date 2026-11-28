import { type TNavigation } from '../types';

export const MAIN_NAVIGATION: TNavigation = {
  links: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  action: { label: 'Start your project', href: '/contact' },
  email: 'hello@pixelhop.example',
};

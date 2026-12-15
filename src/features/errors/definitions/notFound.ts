import { type TErrorPage } from '../types';

export const NOT_FOUND: TErrorPage = {
  label: '404',
  title: 'Page not found.',
  lede: 'The page may have moved, or the link has a typo.',
  primaryAction: { label: 'Back to home', href: '/' },
  secondaryAction: { label: 'See our work', href: '/work' },
};

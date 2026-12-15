import { type TErrorPage } from '../types';

export const SERVER_ERROR: TErrorPage = {
  label: 'Oops',
  title: 'Something broke on our end.',
  lede: "It's not you. Try again in a moment.",
  primaryAction: { label: 'Try again', href: '/' },
  secondaryAction: { label: 'Back to home', href: '/' },
  email: 'hello@pixelhop.example',
};

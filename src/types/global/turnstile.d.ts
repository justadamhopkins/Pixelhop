import { type TMaybeUndefined } from '@typings/utils';

interface ITurnstileRenderOptions {
  sitekey: string;
  action: string;
  theme: 'light';
  size: 'flexible' | 'compact';
}

interface ITurnstile {
  render: (container: HTMLElement, options: ITurnstileRenderOptions) => string;
  getResponse: (widgetId: string) => TMaybeUndefined<string>;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  // oxlint-disable-next-line naming/type-prefix -- must match the DOM type to merge with it
  interface Window {
    turnstile?: ITurnstile;
  }
}

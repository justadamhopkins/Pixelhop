import { useEffect, useRef, useState } from 'react';
import { ENV } from 'varlock/env';

import {
  TURNSTILE_TEST_KEY,
  type TTurnstileAction,
} from '@constants/turnstile';
import { isProdAppEnv } from '@utils/env';

const SITE_KEY = isProdAppEnv()
  ? ENV.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  : TURNSTILE_TEST_KEY.SITE_KEY;

// Cloudflare's flexible widget never shrinks below this width
const FLEXIBLE_MIN_WIDTH_IN_PX = 300;

/**
 * Renders a Turnstile widget into `containerRef` once its script is ready.
 * Tokens are single-use, so call `reset` after every submit.
 */
export const useTurnstile = (action: TTurnstileAction) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>(null);
  const [isScriptReady, setIsScriptReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!isScriptReady || !container || !window.turnstile) {
      return;
    }

    const widgetId = window.turnstile.render(container, {
      sitekey: SITE_KEY,
      action,
      theme: 'light',
      size:
        container.clientWidth < FLEXIBLE_MIN_WIDTH_IN_PX
          ? 'compact'
          : 'flexible',
    });
    widgetIdRef.current = widgetId;

    return () => {
      window.turnstile?.remove(widgetId);
      widgetIdRef.current = null;
    };
  }, [action, isScriptReady]);

  const getToken = () =>
    widgetIdRef.current
      ? window.turnstile?.getResponse(widgetIdRef.current)
      : undefined;

  const reset = () => {
    if (widgetIdRef.current) {
      window.turnstile?.reset(widgetIdRef.current);
    }
  };

  return {
    containerRef,
    getToken,
    reset,
    onScriptReady: () => setIsScriptReady(true),
  };
};

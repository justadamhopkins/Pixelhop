'use client';

import Script from 'next/script';
import { type RefObject } from 'react';

import { type TMaybeNull } from '@typings/utils';

export interface ITurnstileWidgetProps {
  containerRef: RefObject<TMaybeNull<HTMLDivElement>>;
  onScriptReady: () => void;
}

export const TurnstileWidget = ({
  containerRef,
  onScriptReady,
}: ITurnstileWidgetProps) => (
  <>
    <Script
      src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
      onReady={onScriptReady}
    />
    <div
      ref={containerRef}
      className="min-h-16.25 max-w-xs"
    />
  </>
);

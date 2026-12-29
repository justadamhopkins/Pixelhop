'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import { useCallback, useRef, useState, type RefObject } from 'react';

import { type TMaybeNull } from '@typings/utils';

export const useHideOnScroll = (
  ref: RefObject<TMaybeNull<HTMLElement>>,
  threshold = 8,
) => {
  const { scrollY } = useScroll();
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useMotionValueEvent(scrollY, 'change', current => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const last = lastScrollYRef.current;
    const isPinned =
      current < element.offsetHeight ||
      element.querySelector(':focus-visible') !== null ||
      element.querySelector('[data-popup-open]') !== null;

    if (isPinned) {
      setIsHidden(false);
      lastScrollYRef.current = current;
      return;
    }
    if (current - last > threshold) {
      setIsHidden(true);
      lastScrollYRef.current = current;
      return;
    }
    if (last - current > threshold) {
      setIsHidden(false);
      lastScrollYRef.current = current;
    }
  });

  const show = useCallback(() => setIsHidden(false), []);

  return { isHidden, show };
};

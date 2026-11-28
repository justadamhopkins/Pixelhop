'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

export const useHideOnScroll = (
  ref: RefObject<HTMLElement | null>,
  threshold = 8,
) => {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    let frame: number | null = null;
    lastScrollYRef.current = window.scrollY;

    const update = () => {
      frame = null;
      const element = ref.current;
      if (!element) {
        return;
      }

      const current = window.scrollY;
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
    };

    const onScroll = () => {
      frame ??= requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [ref, threshold]);

  const show = useCallback(() => setIsHidden(false), []);

  return { isHidden, show };
};

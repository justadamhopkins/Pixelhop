'use client';

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { useRef, useState } from 'react';
import { useInterval } from 'react-use';

import { Highlight } from '@atoms/Highlight';
import { ListRenderer } from '@utilities/ListRenderer';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

import { wordRotateVariants } from './WordRotate.variants';

const INTERVAL_MS = 2500;
const TRANSITION = { type: 'spring', bounce: 0.3, duration: 0.6 } as const;

export interface IWordRotateProps {
  prefix: string;
  words: string[];
}

export const WordRotate = ({ prefix, words }: IWordRotateProps) => {
  const [index, setIndex] = useState(0);
  const isReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(rootRef);
  const classNames = wordRotateVariants();

  useInterval(
    () => setIndex(current => (current + 1) % words.length),
    isReducedMotion || !isInView ? null : INTERVAL_MS,
  );

  return (
    <>
      <VisuallyHidden>{`${prefix} ${words[0]}`}</VisuallyHidden>
      <span
        ref={rootRef}
        aria-hidden={true}
        className={classNames.root}
      >
        {prefix}{' '}
        <span className={classNames.slot}>
          <ListRenderer
            items={words}
            getId={({ item }) => item}
            render={({ item }) => (
              <span className={classNames.sizer}>
                <Highlight>{item}</Highlight>
              </span>
            )}
          />
          <span className={classNames.pill}>
            <motion.span
              layout={true}
              transition={TRANSITION}
              className={classNames.border}
            >
              <motion.span
                layout={true}
                transition={TRANSITION}
                className={classNames.fill}
              >
                <AnimatePresence
                  mode="popLayout"
                  initial={false}
                >
                  <motion.span
                    key={words[index]}
                    layout="position"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={TRANSITION}
                    className={classNames.word}
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </motion.span>
          </span>
        </span>
      </span>
    </>
  );
};

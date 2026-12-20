'use client';

import { Highlight } from '@atoms/Highlight';
import { ListRenderer } from '@utilities/ListRenderer';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useInterval } from 'react-use';

import { wordRotateVariants } from './WordRotate.variants';

const INTERVAL_MS = 2500;

export interface IWordRotateProps {
  prefix: string;
  words: string[];
}

export const WordRotate = ({ prefix, words }: IWordRotateProps) => {
  const [index, setIndex] = useState(0);
  const isReducedMotion = useReducedMotion();
  const classNames = wordRotateVariants();

  useInterval(
    () => setIndex(current => (current + 1) % words.length),
    isReducedMotion ? null : INTERVAL_MS,
  );

  return (
    <>
      <VisuallyHidden>{`${prefix} ${words[0]}`}</VisuallyHidden>
      <span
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
            <Highlight
              as={motion.span}
              layout={true}
            >
              <motion.span
                layout={true}
                className={classNames.clip}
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
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                    className={classNames.word}
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </Highlight>
          </span>
        </span>
      </span>
    </>
  );
};

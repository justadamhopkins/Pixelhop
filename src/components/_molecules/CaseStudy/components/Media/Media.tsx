'use client';

import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export type TCaseStudyMediaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Media = ({ children, ...rest }: TCaseStudyMediaProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Media');
  const classNames = caseStudyVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.media}
    >
      <div className={classNames.frame}>
        <BrowserFrame
          hasUrlBar={true}
          hasShadow={false}
        >
          <div className={classNames.screen}>{children}</div>
        </BrowserFrame>
      </div>
    </div>
  );
};

import { type ComponentPropsWithoutRef } from 'react';

import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyMediaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Media = ({ children, ...rest }: TCaseStudyMediaProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.media}
    >
      <div className={classNames.frame}>
        <BrowserFrame>
          <div className={classNames.screen}>{children}</div>
        </BrowserFrame>
      </div>
    </div>
  );
};

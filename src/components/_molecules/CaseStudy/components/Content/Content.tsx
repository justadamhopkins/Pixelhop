import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TCaseStudyContentProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};

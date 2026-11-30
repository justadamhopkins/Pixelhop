'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export type TCaseStudyContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TCaseStudyContentProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Content');
  const classNames = caseStudyVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};

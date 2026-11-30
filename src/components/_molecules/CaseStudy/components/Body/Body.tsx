'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export type TCaseStudyBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TCaseStudyBodyProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Body');
  const classNames = caseStudyVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};

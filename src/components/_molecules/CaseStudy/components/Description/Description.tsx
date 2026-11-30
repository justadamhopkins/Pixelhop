'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export type TCaseStudyDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TCaseStudyDescriptionProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Description');
  const classNames = caseStudyVariants(variants);

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};

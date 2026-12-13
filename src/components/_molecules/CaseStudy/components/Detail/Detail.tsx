'use client';

import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { caseStudyVariants } from '../../CaseStudy.variants';
import { useCaseStudyContext } from '../../CaseStudyProvider';

export interface ICaseStudyDetailProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'title'>
> {
  title: string;
}

export const Detail = ({ title, children, ...rest }: ICaseStudyDetailProps) => {
  const { variants } = useCaseStudyContext('CaseStudy.Detail');
  const classNames = caseStudyVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.detail}
    >
      <Heading
        as="h3"
        size="titleM"
      >
        {title}
      </Heading>
      <p className={classNames.detailText}>{children}</p>
    </div>
  );
};

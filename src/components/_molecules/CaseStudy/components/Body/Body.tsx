import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TCaseStudyBodyProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};

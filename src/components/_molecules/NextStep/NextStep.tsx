import { type ElementType } from 'react';

import { NumberBadge } from '@atoms/NumberBadge';
import { type TPolymorphicProps } from '@typings/polymorphic';

import { type TNextStepVariants, nextStepVariants } from './NextStep.variants';

export type TNextStepProps<C extends ElementType = 'div'> = TPolymorphicProps<
  C,
  TNextStepVariants & {
    number: string;
    lead?: string;
  }
>;

export const NextStep = <C extends ElementType = 'div'>({
  as,
  number,
  lead,
  variant,
  children,
  ...rest
}: TNextStepProps<C>) => {
  const Component: ElementType = as ?? 'div';
  const classNames = nextStepVariants({ variant });

  return (
    <Component
      {...rest}
      className={classNames.root}
    >
      <NumberBadge number={number} />
      <span className={classNames.text}>
        {lead && <b className={classNames.lead}>{lead}</b>} {children}
      </span>
    </Component>
  );
};

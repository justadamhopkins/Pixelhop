import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { Lead } from './components/Lead';
import { Number } from './components/Number';
import { Text } from './components/Text';
import { type TNextStepVariants, nextStepVariants } from './NextStep.variants';

export type TNextStepProps<C extends ElementType = 'div'> = TPolymorphicProps<
  C,
  TNextStepVariants
>;

export const NextStep = <C extends ElementType = 'div'>({
  as,
  variant,
  children,
  ...rest
}: TNextStepProps<C>) => {
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      {...rest}
      className={nextStepVariants({ variant }).root}
    >
      {children}
    </Component>
  );
};

NextStep.Number = Number;
NextStep.Lead = Lead;
NextStep.Text = Text;

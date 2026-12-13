import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { nextStepVariants } from '../../NextStep.variants';

export type TNextStepLeadProps = TWithoutClassName<
  ComponentPropsWithoutRef<'b'>
>;

export const Lead = ({ children, ...rest }: TNextStepLeadProps) => (
  <b
    {...rest}
    className={nextStepVariants().lead}
  >
    {children}
  </b>
);

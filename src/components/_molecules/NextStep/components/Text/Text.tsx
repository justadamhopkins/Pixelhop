import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { nextStepVariants } from '../../NextStep.variants';

export type TNextStepTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

export const Text = ({ children, ...rest }: TNextStepTextProps) => (
  <span
    {...rest}
    className={nextStepVariants().text}
  >
    {children}
  </span>
);

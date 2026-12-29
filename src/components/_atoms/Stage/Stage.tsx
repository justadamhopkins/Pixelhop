import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TStageVariants, stageVariants } from './Stage.variants';

export interface IStageProps
  extends TStageVariants, TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

export const Stage = ({ variant, hasDots, children, ...rest }: IStageProps) => (
  <div
    {...rest}
    className={stageVariants({ variant, hasDots })}
  >
    {children}
  </div>
);

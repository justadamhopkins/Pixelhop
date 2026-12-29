import { type ComponentPropsWithoutRef } from 'react';

import { Stage as StageAtom } from '@atoms/Stage';
import { type TWithoutClassName } from '@typings/utils';

export type TSplitSectionStageProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Stage = ({ children }: TSplitSectionStageProps) => (
  <StageAtom
    variant="accentBlue"
    hasDots={true}
  >
    {children}
  </StageAtom>
);

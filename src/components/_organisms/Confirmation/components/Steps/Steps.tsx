import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TConfirmationStepsProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'ol'>, 'children'>
>;

export const Steps = ({ children }: TConfirmationStepsProps) => (
  <ol className="grid w-full overflow-hidden rounded-retro-card border-retro border-retro-ink *:border-retro-ink *:not-first:border-t-retro">
    {children}
  </ol>
);

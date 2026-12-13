import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TCallToActionCopyProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Copy = ({ children }: TCallToActionCopyProps) => (
  <div className="flex min-w-0 flex-col items-start gap-retro-xl [&>p]:max-w-[46ch] [&>p]:type-retro-body-l">
    {children}
  </div>
);

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TProjectListFooterProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Footer = ({ children }: TProjectListFooterProps) => (
  <div className="self-start">{children}</div>
);

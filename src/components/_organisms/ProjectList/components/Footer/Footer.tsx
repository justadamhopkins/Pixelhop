import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

const FOOTER_CLASSES = 'self-start';

export type TProjectListFooterProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Footer = ({ children }: TProjectListFooterProps) => (
  <div className={FOOTER_CLASSES}>{children}</div>
);

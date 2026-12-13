import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { Actions } from './components/Actions';
import { Steps } from './components/Steps';
import { confirmationVariants } from './Confirmation.variants';

export interface IConfirmationProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'title'>
> {
  title: string;
  lede?: string;
}

export const Confirmation = ({
  title,
  lede,
  children,
  ...rest
}: IConfirmationProps) => {
  const classNames = confirmationVariants();

  return (
    <div
      role="status"
      {...rest}
      className={classNames.root}
    >
      <Heading size="displayS">{title}</Heading>
      {lede && <p className={classNames.lede}>{lede}</p>}
      {children}
    </div>
  );
};

Confirmation.Steps = Steps;
Confirmation.Actions = Actions;

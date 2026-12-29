import { type PropsWithChildren } from 'react';

import { Heading } from '@atoms/Heading';

import {
  type TFormAlertVariants,
  formAlertVariants,
} from './FormAlert.variants';

export interface IFormAlertProps extends TFormAlertVariants {
  title: string;
  headingAs?: 'h2' | 'h3';
}

export const FormAlert = ({
  title,
  headingAs = 'h2',
  variant,
  children,
}: PropsWithChildren<IFormAlertProps>) => {
  const classNames = formAlertVariants({ variant });

  return (
    <div
      role="alert"
      className={classNames.root}
    >
      <Heading
        as={headingAs}
        size="titleS"
      >
        {title}
      </Heading>
      <div className={classNames.body}>{children}</div>
    </div>
  );
};

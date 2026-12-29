import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import {
  type TContactLineVariants,
  contactLineVariants,
} from './ContactLine.variants';

export interface IContactLineProps
  extends
    TContactLineVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'p'>> {}

export const ContactLine = ({
  variant,
  children,
  ...rest
}: IContactLineProps) => (
  <p
    {...rest}
    className={contactLineVariants({ variant })}
  >
    {children}
  </p>
);

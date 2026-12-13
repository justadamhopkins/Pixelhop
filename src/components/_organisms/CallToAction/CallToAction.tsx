import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { callToActionVariants } from './CallToAction.variants';
import { Copy } from './components/Copy';

export interface ICallToActionProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {}

export const CallToAction = ({
  variant,
  size,
  children,
  ...rest
}: ICallToActionProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size={size}
  >
    <div className={callToActionVariants()}>{children}</div>
  </SectionLayout>
);

CallToAction.Copy = Copy;

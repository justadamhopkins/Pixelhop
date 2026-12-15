import { Field as BaseField } from '@base-ui/react/field';
import { type PropsWithChildren } from 'react';

import { type TLabelVariants, labelVariants } from './Label.variants';

export interface ILabelProps extends TLabelVariants {
  isOptional?: boolean;
}

export const Label = ({
  isOptional = false,
  variant,
  children,
}: PropsWithChildren<ILabelProps>) => {
  const classNames = labelVariants({ variant });

  return (
    <BaseField.Label className={classNames.root}>
      {children}
      {isOptional && <span className={classNames.optional}> (optional)</span>}
    </BaseField.Label>
  );
};

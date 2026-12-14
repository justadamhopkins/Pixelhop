import { Field as BaseField } from '@base-ui/react/field';
import { type PropsWithChildren } from 'react';

import {
  type TFieldHintVariants,
  fieldHintVariants,
} from './FieldHint.variants';

export type TFieldHintProps = PropsWithChildren<TFieldHintVariants>;

export const FieldHint = ({ variant, children }: TFieldHintProps) => (
  <BaseField.Description className={fieldHintVariants({ variant })}>
    {children}
  </BaseField.Description>
);

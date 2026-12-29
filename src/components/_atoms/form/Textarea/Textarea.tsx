import { Field as BaseField } from '@base-ui/react/field';
import { type ComponentProps } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TInputVariants, inputVariants } from '../Input/Input.variants';

export type TTextareaProps = TWithoutClassName<ComponentProps<'textarea'>> &
  Pick<TInputVariants, 'variant'>;

export const Textarea = ({ rows = 6, variant, ...rest }: TTextareaProps) => (
  <BaseField.Control
    render={
      <textarea
        rows={rows}
        {...rest}
      />
    }
    className={inputVariants({ variant, isMultiline: true })}
  />
);

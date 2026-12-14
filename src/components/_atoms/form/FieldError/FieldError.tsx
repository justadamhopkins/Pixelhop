import { Icon } from '@atoms/Icon';
import { Field as BaseField } from '@base-ui/react/field';
import { type TFieldErrors } from '@typings/form';
import { isNull } from '@utils/primitives/boolean';

import {
  type TFieldErrorVariants,
  fieldErrorVariants,
} from './FieldError.variants';

export interface IFieldErrorProps extends TFieldErrorVariants {
  errors: TFieldErrors;
}

export const FieldError = ({ errors, variant }: IFieldErrorProps) => {
  return (
    <BaseField.Error
      match={!isNull(errors)}
      className={fieldErrorVariants({ variant })}
    >
      <Icon
        name="error"
        size="md"
      />
      {errors?.[0]}
    </BaseField.Error>
  );
};

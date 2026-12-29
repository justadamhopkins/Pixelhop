import { type ComponentPropsWithoutRef } from 'react';

import { Heading } from '@atoms/Heading';
import { Icon, type TIconName } from '@atoms/Icon';
import { type TMaybeUndefined, type TWithoutClassName } from '@typings/utils';

import {
  type TReasonItemVariants,
  reasonItemVariants,
} from './ReasonItem.variants';

export type TReasonIcon = Extract<
  TIconName,
  'ai-native' | 'fast-turnaround' | 'direct-to-team' | 'attention-to-detail'
>;

export interface IReasonItemProps
  extends
    TReasonItemVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> {
  icon?: TMaybeUndefined<TReasonIcon>;
  title: string;
}

export const ReasonItem = ({
  icon,
  title,
  variant,
  children,
  ...rest
}: IReasonItemProps) => {
  const classNames = reasonItemVariants({ variant });

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      {icon && (
        <Icon
          name={icon}
          size="lg"
        />
      )}
      <Heading
        as="h3"
        size="titleM"
      >
        {title}
      </Heading>
      <p className={classNames.text}>{children}</p>
    </div>
  );
};

import { type INumberBadgeProps, NumberBadge } from '@atoms/NumberBadge';

export type TNextStepNumberProps = Omit<INumberBadgeProps, 'variant'>;

export const Number = ({ children, ...rest }: TNextStepNumberProps) => (
  <NumberBadge {...rest}>{children}</NumberBadge>
);

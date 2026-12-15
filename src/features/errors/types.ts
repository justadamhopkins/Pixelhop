import { type TAction } from '@features/shared/components/Action';

export type TErrorPage = {
  label: string;
  title: string;
  lede: string;
  primaryAction: TAction;
  secondaryAction: TAction;
  email?: string;
};

import { type PropsWithChildren } from 'react';

export const PageWrapper = ({ children }: PropsWithChildren) => {
  return <div className="flex min-h-dvh flex-col">{children}</div>;
};

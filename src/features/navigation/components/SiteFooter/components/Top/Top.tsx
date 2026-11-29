import { type PropsWithChildren } from 'react';

export const Top = ({ children }: PropsWithChildren) => (
  <div className="flex flex-wrap items-start justify-between gap-x-space-2xl gap-y-space-l">
    {children}
  </div>
);

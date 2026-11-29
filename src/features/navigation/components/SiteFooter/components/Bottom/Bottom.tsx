import { type PropsWithChildren } from 'react';

export const Bottom = ({ children }: PropsWithChildren) => (
  <div className="flex flex-wrap justify-between gap-space-xs border-t-3 border-ink pt-space-s type-small font-medium">
    {children}
  </div>
);

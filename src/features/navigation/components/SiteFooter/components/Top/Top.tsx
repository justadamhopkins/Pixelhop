import { type PropsWithChildren } from 'react';

export const Top = ({ children }: PropsWithChildren) => (
  <div className="flex flex-wrap items-end justify-between gap-retro-l">
    {children}
  </div>
);

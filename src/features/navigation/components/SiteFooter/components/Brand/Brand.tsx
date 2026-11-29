import { type PropsWithChildren } from 'react';

export const Brand = ({ children }: PropsWithChildren) => (
  <div className="flex max-w-95 flex-[1_1_17.5rem] flex-col items-start gap-space-s">
    {children}
  </div>
);

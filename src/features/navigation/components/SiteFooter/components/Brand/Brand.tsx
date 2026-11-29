import { type PropsWithChildren } from 'react';

export const Brand = ({ children }: PropsWithChildren) => (
  <div className="flex max-w-sm grow basis-70 flex-col items-start gap-space-s">
    {children}
  </div>
);

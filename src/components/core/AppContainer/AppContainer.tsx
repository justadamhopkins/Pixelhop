import { type FC, type ReactNode } from 'react';

interface IAppContainerProps {
  children: ReactNode;
}

export const AppContainer: FC<IAppContainerProps> = ({ children }) => {
  return (
    <main>
      <h1 className="type-display">Hello world!</h1>
      {children}
    </main>
  );
};

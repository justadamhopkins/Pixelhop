import { Container } from '@atoms/Container';
import { HeadRoom } from '@molecules/HeadRoom';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSiteHeaderProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const SiteHeader = ({ children }: TSiteHeaderProps) => (
  <HeadRoom>
    <Container>
      <div className="flex items-center justify-between gap-4 py-3.5">
        {children}
      </div>
    </Container>
  </HeadRoom>
);

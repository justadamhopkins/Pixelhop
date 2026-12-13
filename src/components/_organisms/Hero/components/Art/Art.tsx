import { Logo } from '@atoms/Logo';
import { Stage } from '@atoms/Stage';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type THeroArtProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Art = ({ children }: THeroArtProps) => (
  <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
    <Stage variant="accentGreen">
      <div className="relative aspect-square">
        <div className="absolute right-[12%] bottom-[15%] left-[9%] -rotate-3">
          {children}
        </div>
        <span
          aria-hidden="true"
          className="absolute top-[22%] left-[93%] size-3 bg-retro-ink"
        />
        <span
          aria-hidden="true"
          className="absolute top-[11%] left-[88%] size-3 bg-retro-ink"
        />
        <span
          aria-hidden="true"
          className="absolute top-[5%] left-[81%] size-3 bg-retro-ink"
        />
        <div
          aria-hidden="true"
          className="absolute top-[13%] left-[44%] w-[30%] origin-bottom motion-safe:animate-bunny-hop [&_span]:flex [&_span]:w-full [&_svg]:size-full"
        >
          <Logo
            layout="mark"
            label=""
          />
        </div>
      </div>
    </Stage>
  </div>
);
